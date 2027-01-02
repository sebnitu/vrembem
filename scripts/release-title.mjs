#!/usr/bin/env node

/**
 * Validates a release PR title and prints its version.
 *
 * The title must be `Release v<version>` (for example `Release v1.0.0`), the
 * version must be higher than the latest tag and its tag must not exist yet.
 * Used by the Release Preview check and by the Release workflow.
 *
 * Usage:
 *   node scripts/release-title.mjs "Release v1.0.0"
 */

import { compare, fail, latestVersion, run, versionPattern } from "./lib.mjs";

const [title] = process.argv.slice(2);
if (!title) fail('Usage: node scripts/release-title.mjs "Release v1.0.0"');

const match = title.match(/^Release v(\S+)$/);
if (!match || !versionPattern.test(match[1])) {
  fail(
    `Invalid release PR title "${title}". Use the format "Release v1.0.0" (or "Release v1.0.0-beta.0").`
  );
}

const version = match[1];
const current = latestVersion();

if (current && compare(version, current) <= 0) {
  fail(
    `Version ${version} must be greater than the current version ${current}.`
  );
}

if (run("git", ["tag", "--list", `v${version}`])) {
  fail(`Tag v${version} already exists.`);
}

console.log(version);
