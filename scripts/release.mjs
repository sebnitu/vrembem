#!/usr/bin/env node

/**
 * Prepares a release from `main`: adds the changelog entry, then bumps the
 * version, commits, tags and pushes. The Release workflow runs this after a
 * release PR is merged, and it can be run locally as a fallback.
 *
 * Usage:
 *   npm run release -- <version> [--dry-run]
 *
 * Options:
 *   --dry-run  Run all checks and preview the changelog entry without
 *              changing anything
 */

import { existsSync } from "node:fs";
import { compare, fail, latestVersion, run, versionPattern } from "./lib.mjs";

const usage = "Usage: npm run release -- <version> [--dry-run]";

const args = process.argv.slice(2);
const flags = args.filter((arg) => arg.startsWith("--"));
const [input] = args.filter((arg) => !arg.startsWith("--"));
const dryRun = flags.includes("--dry-run");

const unknown = flags.filter((flag) => flag !== "--dry-run");
if (unknown.length) fail(`Unknown option: ${unknown.join(", ")}\n${usage}`);
if (!input) fail(usage);

const version = input.replace(/^v/, "");
const tag = `v${version}`;
if (!versionPattern.test(version)) {
  fail(`Invalid version "${input}". Expected a format like 1.0.0 or v1.0.0.`);
}

// Preflight checks
const branch = run("git", ["branch", "--show-current"]);
if (branch !== "main")
  fail(`Releases must be made from main (on "${branch}").`);

if (run("git", ["status", "--porcelain"])) {
  fail("The working tree has uncommitted changes.");
}

run("git", ["fetch", "--tags", "--force", "origin", "main"]);
const [behind, ahead] = run("git", [
  "rev-list",
  "--left-right",
  "--count",
  "origin/main...HEAD"
])
  .split(/\s+/)
  .map(Number);
if (behind || ahead) {
  fail(
    `main is not in sync with origin/main (${behind} behind, ${ahead} ahead).`
  );
}

if (run("git", ["tag", "--list", tag])) fail(`Tag ${tag} already exists.`);

const current = latestVersion();
if (current && compare(version, current) <= 0) {
  fail(
    `Version ${version} must be greater than the current version ${current}.`
  );
}

if (dryRun) {
  console.log(
    `Previewing ${tag}${current ? ` (current version ${current})` : ""}\n`
  );
  run("node", ["scripts/changelog.mjs", tag, "--dry-run"], {
    stdio: "inherit"
  });
  console.log(`\nDry run complete. Nothing was changed.`);
  process.exit(0);
}

// A failure after this point can leave local commits. Discard them with
// `git reset --hard origin/main` before trying again.
run("node", ["scripts/changelog.mjs", tag, "--commit"], { stdio: "inherit" });
if (existsSync(new URL("../lerna.json", import.meta.url))) {
  run("npx", ["lerna", "version", version, "--force-publish", "--yes"], {
    stdio: "inherit"
  });
} else {
  run("npm", ["pkg", "set", `version=${version}`]);
  run("npm", ["install", "--package-lock-only"]);
  run("git", ["add", "package.json", "package-lock.json"]);
  run("git", ["commit", "-m", `chore(release): ${tag}`]);
  run("git", ["tag", "-a", tag, "-m", tag]);
  run("git", ["push", "origin", "main", "--follow-tags"]);
}
console.log(`\nPushed ${tag}.`);
