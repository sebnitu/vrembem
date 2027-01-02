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

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import {
  compare,
  fail,
  latestVersion,
  run,
  versionPattern,
  workspacePackages
} from "./lib.mjs";

const rootDir = fileURLToPath(new URL("..", import.meta.url));
const depFields = [
  "dependencies",
  "devDependencies",
  "peerDependencies",
  "optionalDependencies"
];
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

const filesToStage = bumpVersions(version);
run("git", ["add", ...filesToStage]);
run("git", ["commit", "-m", `chore(release): ${tag}`]);
run("git", ["tag", "-a", tag, "-m", tag]);
run("git", ["push", "origin", "main", "--follow-tags"]);
console.log(`\nPushed ${tag}.`);

function bumpVersions(nextVersion) {
  const workspaces = workspacePackages();
  const files = [];

  const rootPkgPath = join(rootDir, "package.json");
  const rootPkg = JSON.parse(readFileSync(rootPkgPath, "utf8"));
  const rootHasVersion = !workspaces.length || Boolean(rootPkg.version);

  if (rootHasVersion) {
    rootPkg.version = nextVersion;
    writeFileSync(rootPkgPath, `${JSON.stringify(rootPkg, null, 2)}\n`);
    files.push("package.json");
  }

  const names = new Set(workspaces.map(({ pkg }) => pkg.name));
  for (const { pkgPath, pkg } of workspaces) {
    pkg.version = nextVersion;
    updateInternalDeps(pkg, names, nextVersion);
    writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
    files.push(relative(rootDir, pkgPath));
  }

  const lockPath = join(rootDir, "package-lock.json");
  if (existsSync(lockPath)) {
    const lock = JSON.parse(readFileSync(lockPath, "utf8"));
    if (rootHasVersion) {
      lock.version = nextVersion;
      if (lock.packages?.[""]) lock.packages[""].version = nextVersion;
    }
    if (workspaces.length && lock.packages) {
      for (const { dir } of workspaces) {
        const key = relative(rootDir, dir).replaceAll("\\", "/");
        const entry = lock.packages[key];
        if (!entry) continue;
        entry.version = nextVersion;
        updateInternalDeps(entry, names, nextVersion);
      }
    }
    writeFileSync(lockPath, `${JSON.stringify(lock, null, 2)}\n`);
    files.push("package-lock.json");
  }

  return files;
}

function updateInternalDeps(manifest, names, nextVersion) {
  for (const field of depFields) {
    if (!manifest[field]) continue;
    for (const dep of Object.keys(manifest[field])) {
      if (names.has(dep)) manifest[field][dep] = `^${nextVersion}`;
    }
  }
}
