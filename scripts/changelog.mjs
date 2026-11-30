#!/usr/bin/env node

/**
 * Generates the changelog entry for a release and adds it to CHANGELOG.md.
 *
 * Usage:
 *   npm run changelog -- <version> [--dry-run] [--commit]
 *
 * Options:
 *   --dry-run  Print the generated entry without modifying CHANGELOG.md
 *   --commit   Commit CHANGELOG.md using the release commit message template
 *
 * Authentication uses `GITHUB_AUTH` if set (a stale token will fail with
 * "Bad credentials"), otherwise falls back to the GitHub CLI token.
 */

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const changelogPath = new URL("../CHANGELOG.md", import.meta.url);
const usage = "Usage: npm run changelog -- <version> [--dry-run] [--commit]";

const args = process.argv.slice(2);
const flags = args.filter((arg) => arg.startsWith("--"));
const [input] = args.filter((arg) => !arg.startsWith("--"));
const dryRun = flags.includes("--dry-run");
const commit = flags.includes("--commit");

const unknown = flags.filter(
  (flag) => !["--dry-run", "--commit"].includes(flag)
);
if (unknown.length) fail(`Unknown option: ${unknown.join(", ")}\n${usage}`);
if (!input) fail(usage);
if (dryRun && commit) fail("--dry-run and --commit cannot be used together.");

const version = input.startsWith("v") ? input : `v${input}`;
if (!/^v\d+\.\d+\.\d+(-[\w.]+)?$/.test(version)) {
  fail(`Invalid version "${input}". Expected a format like 7.0.0 or v7.0.0.`);
}

const changelog = readFileSync(changelogPath, "utf8");
if (new RegExp(`^## ${escapeRegExp(version)}( |$)`, "m").test(changelog)) {
  fail(`CHANGELOG.md already contains an entry for ${version}.`);
}

const entry = format(generate(version));
if (!entry.includes("\n### ")) {
  fail(
    "No changelog entries were generated. Check that the latest tag is reachable and PRs are labeled."
  );
}

if (dryRun) {
  console.log(entry);
  process.exit(0);
}

// Insert the new entry above the most recent release
const marker = changelog.search(/^## v\d/m);
if (marker === -1) fail("Could not find an existing release in CHANGELOG.md.");
writeFileSync(
  changelogPath,
  `${changelog.slice(0, marker)}${entry}\n\n${changelog.slice(marker)}`
);
console.log(`Added ${version} to CHANGELOG.md`);

if (commit) {
  run("git", ["add", "CHANGELOG.md"]);
  run("git", [
    "commit",
    "-m",
    `chore(release): add ${version} to CHANGELOG.md`
  ]);
}

function generate(version) {
  const token = process.env.GITHUB_AUTH || run("gh", ["auth", "token"]).trim();
  const from = latestStableTag();
  return run(
    "npx",
    [
      "lerna-changelog",
      ...(from ? ["--from", from] : []),
      "--next-version",
      version
    ],
    { env: { ...process.env, GITHUB_AUTH: token } }
  );
}

// Entries cover everything since the last stable release, so a release that
// follows a prerelease includes the changes already in that prerelease.
function latestStableTag() {
  return run("git", ["tag", "--list", "v*", "--sort=-v:refname"])
    .split("\n")
    .find((tag) => tag && !tag.includes("-"));
}

// Match the existing changelog style: `###` headings, no author attribution
// and no committers list.
function format(output) {
  return output
    .replace(/^#### Committers:[\s\S]*$/m, "")
    .replace(/^#### /gm, "### ")
    .replace(/ \(\[@[\w-]+\]\(https:\/\/github\.com\/[\w-]+\)\)$/gm, "")
    .trim();
}

function run(command, args, options = {}) {
  try {
    return execFileSync(command, args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      ...options
    });
  } catch (error) {
    const output = `${error.stdout ?? ""}${error.stderr ?? ""}`.trim();
    fail(`Command failed: ${command} ${args.join(" ")}\n${output}`);
  }
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
