#!/usr/bin/env node

/**
 * Computes the next release version from the PRs and direct commits since the
 * last stable tag: `PR: breaking` bumps major, `PR: feat` bumps minor and
 * anything else bumps patch.
 *
 * Usage:
 *   node scripts/next-version.mjs [--from <ref>] [--to <ref>]
 *
 * Requires the GitHub CLI, authenticated with `gh auth login` or `GH_TOKEN`.
 */

import { parseArgs } from "node:util";
import { collect } from "./changelog.mjs";
import { compare, fail, latestVersion } from "./lib.mjs";

const usage =
  "Usage: node scripts/next-version.mjs [--from <ref>] [--to <ref>]";

let options;
try {
  ({ values: options } = parseArgs({
    options: {
      from: { type: "string" },
      to: { type: "string" }
    }
  }));
} catch (error) {
  fail(`${error.message}\n${usage}`);
}

const stable = latestVersion({ stable: true });
if (!stable) fail("Could not find a previous stable release tag.");

const entries = await collect({
  from: options.from,
  to: options.to,
  includePackages: false
});

const bump = entries.some((entry) => entry.label === "PR: breaking")
  ? "major"
  : entries.some((entry) => entry.label === "PR: feat")
    ? "minor"
    : "patch";

let [major, minor, patch] = stable.split(".").map(Number);
if (bump === "major") [major, minor, patch] = [major + 1, 0, 0];
else if (bump === "minor") [minor, patch] = [minor + 1, 0];
else patch += 1;

let next = `${major}.${minor}.${patch}`;

// If a prerelease tag already exists at or above the computed bump (for example
// v7.2.0-beta.0 when only fixes followed), graduate to its stable version.
const latest = latestVersion();
if (latest && compare(next, latest) <= 0) {
  const base = latest.split("-")[0];
  if (compare(base, latest) > 0) {
    next = base;
  } else {
    const [lmaj, lmin, lpat] = base.split(".").map(Number);
    next = `${lmaj}.${lmin}.${lpat + 1}`;
  }
}

console.log(next);
