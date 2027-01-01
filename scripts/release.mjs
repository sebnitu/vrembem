#!/usr/bin/env node

/**
 * Prepares a release from `main`: adds the changelog entry, then bumps the
 * version, tags and pushes using lerna. The Release workflow runs this after a
 * release PR is merged, and it can be run locally as a fallback.
 *
 * Usage:
 *   npm run release -- <version> [--dry-run] [--force-publish]
 *
 * Options:
 *   --dry-run        Run all checks and preview the changelog entry without
 *                    changing anything
 *   --force-publish  Bump all packages, not only the ones with changes
 */

import { readFileSync } from "node:fs";
import { compare, fail, run, versionPattern } from "./lib.mjs";

const usage =
  "Usage: npm run release -- <version> [--dry-run] [--force-publish]";
const lernaConfig = JSON.parse(
  readFileSync(new URL("../lerna.json", import.meta.url), "utf8")
);

const args = process.argv.slice(2);
const flags = args.filter((arg) => arg.startsWith("--"));
const [input] = args.filter((arg) => !arg.startsWith("--"));
const dryRun = flags.includes("--dry-run");
const forcePublish = flags.includes("--force-publish");

const unknown = flags.filter(
  (flag) => !["--dry-run", "--force-publish"].includes(flag)
);
if (unknown.length) fail(`Unknown option: ${unknown.join(", ")}\n${usage}`);
if (!input) fail(usage);

const version = input.replace(/^v/, "");
const tag = `v${version}`;
if (!versionPattern.test(version)) {
  fail(`Invalid version "${input}". Expected a format like 7.1.0 or v7.1.0.`);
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

if (compare(version, lernaConfig.version) <= 0) {
  fail(
    `Version ${version} must be greater than the current version ${lernaConfig.version}.`
  );
}

if (dryRun) {
  console.log(`Previewing ${tag} (current version ${lernaConfig.version})\n`);
  run("node", ["scripts/changelog.mjs", tag, "--dry-run"], {
    stdio: "inherit"
  });
  console.log(`\nDry run complete. Nothing was changed.`);
  process.exit(0);
}

// A failure after this point can leave a local changelog commit. Discard it
// with `git reset --hard origin/main` before trying again.
run("node", ["scripts/changelog.mjs", tag, "--commit"], { stdio: "inherit" });
run(
  "npx",
  [
    "lerna",
    "version",
    version,
    "--yes",
    ...(forcePublish ? ["--force-publish"] : [])
  ],
  { stdio: "inherit" }
);
console.log(`\nPushed ${tag}.`);
