#!/usr/bin/env node

/**
 * Prepares a release from `main`: adds the changelog entry, then bumps the
 * version, tags and pushes using lerna. Pushing the tag triggers the Release
 * workflow, which publishes to NPM and creates the GitHub release.
 *
 * This is the same script the "Prepare Release" workflow runs, so a release
 * can be made from GitHub Actions or locally.
 *
 * Usage:
 *   npm run release -- <version> [--dry-run] [--force-publish]
 *
 * Options:
 *   --dry-run        Run all checks and preview the changelog entry without
 *                    changing anything
 *   --force-publish  Bump all packages, not only the ones with changes
 */

import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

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
if (!/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(version)) {
  fail(`Invalid version "${input}". Expected a format like 7.1.0 or v7.1.0.`);
}

// Preflight checks
const branch = capture("git", ["branch", "--show-current"]);
if (branch !== "main")
  fail(`Releases must be made from main (on "${branch}").`);

if (capture("git", ["status", "--porcelain"])) {
  fail("The working tree has uncommitted changes.");
}

capture("git", ["fetch", "--tags", "--force", "origin", "main"]);
const [behind, ahead] = capture("git", [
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

if (capture("git", ["tag", "--list", tag])) fail(`Tag ${tag} already exists.`);

if (compare(version, lernaConfig.version) <= 0) {
  fail(
    `Version ${version} must be greater than the current version ${lernaConfig.version}.`
  );
}

if (dryRun) {
  console.log(`Previewing ${tag} (current version ${lernaConfig.version})\n`);
  run("node", ["scripts/changelog.mjs", tag, "--dry-run"]);
  console.log(`\nDry run complete. Nothing was changed.`);
  process.exit(0);
}

// A failure after this point can leave a local changelog commit. Discard it
// with `git reset --hard origin/main` before trying again.
run("node", ["scripts/changelog.mjs", tag, "--commit"]);
run("npx", [
  "lerna",
  "version",
  version,
  "--yes",
  ...(forcePublish ? ["--force-publish"] : [])
]);
console.log(`\nPushed ${tag}. The Release workflow will publish it to NPM.`);

// Compares two versions by number, ranking a prerelease below its release
function compare(a, b) {
  const parse = (v) => {
    const [core, pre] = v.split(/-(.*)/s);
    return { core: core.split(".").map(Number), pre };
  };
  const [x, y] = [parse(a), parse(b)];
  for (let i = 0; i < 3; i++) {
    if (x.core[i] !== y.core[i]) return x.core[i] - y.core[i];
  }
  if (x.pre === y.pre) return 0;
  if (!x.pre) return 1;
  if (!y.pre) return -1;
  return x.pre.localeCompare(y.pre, "en", { numeric: true });
}

function capture(command, args) {
  const result = spawnSync(command, args, { encoding: "utf8" });
  if (result.status !== 0) {
    fail(
      `Command failed: ${command} ${args.join(" ")}\n${result.stderr}`.trim()
    );
  }
  return result.stdout.trim();
}

function run(command, args) {
  const result = spawnSync(command, args, { stdio: "inherit" });
  if (result.status !== 0) {
    fail(`Command failed: ${command} ${args.join(" ")}`);
  }
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
