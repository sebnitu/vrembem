#!/usr/bin/env node

/**
 * Generates the changelog entry for a release and adds it to CHANGELOG.md.
 *
 * The entry lists the merged PRs with a `PR: *` label since the last stable
 * release, grouped by label (and by workspace package in monorepos). Commits
 * pushed straight to a branch are included when they use a conventional prefix
 * such as `fix:` or `feat:`. `PR: dep` PRs and unlabeled PRs are left out.
 *
 * Usage:
 *   npm run changelog -- <version> [--dry-run] [--commit] [--from <ref>] [--to <ref>]
 *
 * Options:
 *   --dry-run  Print the generated entry without modifying CHANGELOG.md
 *   --commit   Commit CHANGELOG.md using the release commit message template
 *   --from     Start of the range, exclusive (default: the last stable tag)
 *   --to       End of the range (default: HEAD)
 *
 * Requires the GitHub CLI, authenticated with `gh auth login` or `GH_TOKEN`.
 */

import { execFile } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs, promisify } from "node:util";
import { fail, latestVersion, run, workspaceRoots } from "./lib.mjs";

const execFileAsync = promisify(execFile);
const changelogPath = new URL("../CHANGELOG.md", import.meta.url);
const usage =
  "Usage: npm run changelog -- <version> [--dry-run] [--commit] [--from <ref>] [--to <ref>]";

// Section order and headings. Keep in sync with the tags table in CHANGELOG.md
const sections = {
  "PR: breaking": ":fire: Breaking Changes",
  "PR: feat": ":tada: New Feature",
  "PR: fix": ":bug: Bug Fix",
  "PR: refactor": ":house: Refactor",
  "PR: test": ":white_check_mark: Testing",
  "PR: docs": ":books: Documentation",
  "PR: chore": ":hammer: Chore"
};

// Maps the type of a conventional commit to a section
const commitTypes = {
  feat: "PR: feat",
  fix: "PR: fix",
  refactor: "PR: refactor",
  test: "PR: test",
  docs: "PR: docs",
  chore: "PR: chore"
};

async function main() {
  let options, positionals;
  try {
    ({ values: options, positionals } = parseArgs({
      allowPositionals: true,
      options: {
        "dry-run": { type: "boolean" },
        commit: { type: "boolean" },
        from: { type: "string" },
        to: { type: "string" }
      }
    }));
  } catch (error) {
    fail(`${error.message}\n${usage}`);
  }

  const [input] = positionals;
  const dryRun = options["dry-run"];
  if (!input) fail(usage);
  if (dryRun && options.commit) {
    fail("--dry-run and --commit cannot be used together.");
  }

  const version = input.startsWith("v") ? input : `v${input}`;
  if (!/^v\d+\.\d+\.\d+(-[\w.]+)?$/.test(version)) {
    fail(`Invalid version "${input}". Expected a format like 1.0.0 or v1.0.0.`);
  }

  const changelog = readFileSync(changelogPath, "utf8");
  if (new RegExp(`^## ${escapeRegExp(version)}( |$)`, "m").test(changelog)) {
    fail(`CHANGELOG.md already contains an entry for ${version}.`);
  }

  const entry = render(
    version,
    await collect({ from: options.from, to: options.to })
  );

  if (dryRun) {
    console.log(entry);
    process.exit(0);
  }

  // Insert the new entry above the most recent release
  const marker = changelog.search(/^## v\d/m);
  if (marker === -1)
    fail("Could not find an existing release in CHANGELOG.md.");
  writeFileSync(
    changelogPath,
    `${changelog.slice(0, marker)}${entry}\n\n${changelog.slice(marker)}`
  );
  console.log(`Added ${version} to CHANGELOG.md`);

  if (options.commit) {
    run("git", ["add", "CHANGELOG.md"]);
    run("git", [
      "commit",
      "-m",
      `chore(release): add ${version} to CHANGELOG.md`
    ]);
  }
}

// Finds the PRs and direct commits in the release range
export async function collect({
  from: fromRef,
  to: toRef,
  includePackages = true
} = {}) {
  const roots = includePackages ? workspaceRoots() : [];
  const hasPackages = roots.length > 0;

  const repo =
    process.env.GITHUB_REPOSITORY ||
    run("gh", [
      "repo",
      "view",
      "--json",
      "nameWithOwner",
      "--jq",
      ".nameWithOwner"
    ]).trim();

  // Entries cover everything since the last stable release, so a release that
  // follows a prerelease includes the changes already in that prerelease.
  const from = fromRef ?? latestVersion({ stable: true, prefix: "v" });
  if (!from) fail("Could not find a previous stable release tag.");
  const range = `${from}..${toRef ?? "HEAD"}`;

  const commits = run("git", ["log", "--no-merges", "--format=%H\t%s", range])
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [sha, ...subject] = line.split("\t");
      return { sha, subject: subject.join("\t") };
    });

  // Squash merged commits belong to their PR. The release PR itself (next into
  // main) also lists every commit it carries, so it is ignored.
  const prs = new Map();
  const direct = [];
  await mapLimit(commits, 8, async (commit) => {
    // Commits that aren't on GitHub yet (local dry runs) have no PR
    const output = await gh(
      [
        "api",
        `repos/${repo}/commits/${commit.sha}/pulls`,
        "--jq",
        "[.[] | { number, title, merged: (.merged_at != null), base: .base.ref, head: .head.ref, labels: [.labels[].name] }]"
      ],
      /No commit found/
    );
    const found = JSON.parse(output || "[]").filter(
      (pr) =>
        pr.merged &&
        ["next", "main"].includes(pr.base) &&
        !(pr.base === "main" && pr.head === "next")
    );
    if (found.length) found.forEach((pr) => prs.set(pr.number, pr));
    else direct.push(commit);
  });

  const entries = [];

  // Newest PRs first, matching the existing entries
  const sorted = [...prs.values()].sort((a, b) => b.number - a.number);
  await mapLimit(sorted, 8, async (pr) => {
    const label = Object.keys(sections).find((name) =>
      pr.labels.includes(name)
    );
    if (!label) {
      // Dependency updates are intentionally left out of the changelog
      if (!pr.labels.some((name) => ["PR: dep", "dep"].includes(name))) {
        console.error(`Skipped #${pr.number}: no changelog label.`);
      }
      return;
    }
    const files = hasPackages
      ? await gh([
          "api",
          `repos/${repo}/pulls/${pr.number}/files`,
          "--paginate",
          "--jq",
          ".[].filename"
        ])
      : "";
    entries.push({
      order: pr.number,
      label,
      packages: hasPackages ? packages(files.split("\n"), roots) : [],
      line: `[#${pr.number}](https://github.com/${repo}/pull/${pr.number}) ${pr.title}`
    });
  });
  entries.sort((a, b) => b.order - a.order);

  // Direct commits follow the PRs, newest first
  for (const commit of direct) {
    const label = commitLabel(commit.subject);
    if (!label) continue;
    const files = hasPackages
      ? run("git", ["show", "--name-only", "--format=", commit.sha]).split("\n")
      : [];
    entries.push({
      label,
      packages: hasPackages ? packages(files, roots) : [],
      line: `[${commit.sha.slice(0, 7)}](https://github.com/${repo}/commit/${commit.sha}) ${commit.subject}`
    });
  }

  return entries;
}

function render(version, entries) {
  const date = new Date().toISOString().slice(0, 10);
  const lines = [`## ${version} (${date})`];

  for (const [label, heading] of Object.entries(sections)) {
    const items = entries.filter((item) => item.label === label);
    if (!items.length) continue;

    // Entries that touched the same packages share a group
    const groups = new Map();
    for (const item of items) {
      const key = item.packages.map((name) => `\`${name}\``).join(", ");
      groups.set(key, [...(groups.get(key) ?? []), item]);
    }

    lines.push("", `### ${heading}`);
    for (const [key, group] of groups) {
      if (key) {
        lines.push(`* ${key}`, ...group.map((item) => `  * ${item.line}`));
      } else {
        lines.push(...group.map((item) => `* ${item.line}`));
      }
    }
  }

  if (lines.length === 1) lines.push("", "No notable changes.");
  return lines.join("\n");
}

// Direct commits are only included for conventional types. Release and
// dependency commits are skipped, and `!` marks a breaking change.
function commitLabel(subject) {
  const match = subject.match(/^(\w+)(?:\(([^)]*)\))?(!)?: /);
  if (!match) return null;
  const [, type, scope, breaking] = match;
  if (!commitTypes[type] || ["release", "deps", "deps-dev"].includes(scope)) {
    return null;
  }
  return breaking ? "PR: breaking" : commitTypes[type];
}

// Sorted names of the workspace packages touched by a list of file paths
function packages(files, roots) {
  const pattern = new RegExp(
    `^(?:${roots.map(escapeRegExp).join("|")})/([^/]+)/`
  );
  const names = files.map((file) => file.match(pattern)?.[1]).filter(Boolean);
  return [...new Set(names)].sort();
}

// Runs the GitHub CLI. An error matching `tolerate` returns an empty string.
async function gh(args, tolerate) {
  try {
    const { stdout } = await execFileAsync("gh", args, {
      encoding: "utf8",
      maxBuffer: 32 * 1024 * 1024
    });
    return stdout.trim();
  } catch (error) {
    if (tolerate?.test(error.stderr ?? "")) return "";
    fail(`Command failed: gh ${args.join(" ")}\n${error.stderr ?? error}`);
  }
}

async function mapLimit(items, limit, fn) {
  let index = 0;
  const worker = async () => {
    while (index < items.length) await fn(items[index++]);
  };
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker)
  );
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

if (
  process.argv[1] &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1])
) {
  await main();
}
