#!/usr/bin/env node

/**
 * Publishes all non-private workspace packages to npm in topological
 * dependency order. Packages whose current version is already published are
 * skipped, so failed publish runs can be re-run safely.
 *
 * Usage:
 *   node scripts/publish.mjs [--tag <dist-tag>] [--dry-run]
 *
 * Options:
 *   --tag      npm dist-tag to publish under (e.g. "next" for prereleases)
 *   --dry-run  Check registry state and run `npm publish --dry-run` without
 *              publishing anything
 */

import { execFileSync } from "node:child_process";
import { parseArgs } from "node:util";
import { fail, run, workspacePackages } from "./lib.mjs";
import { workspaceTiers } from "./workspaces.mjs";

const usage = "Usage: node scripts/publish.mjs [--tag <dist-tag>] [--dry-run]";

let options;
try {
  ({ values: options } = parseArgs({
    options: {
      tag: { type: "string" },
      "dry-run": { type: "boolean" }
    }
  }));
} catch (error) {
  fail(`${error.message}\n${usage}`);
}

const dryRun = Boolean(options["dry-run"]);
const distTag = options.tag;

const packages = workspacePackages().filter((entry) => !entry.pkg.private);
const ordered = workspaceTiers(packages).flat();

let published = 0;
let skipped = 0;

for (const { dir, pkg } of ordered) {
  const spec = `${pkg.name}@${pkg.version}`;
  if (isPublished(pkg.name, pkg.version)) {
    console.log(`Skipping ${spec} (already published).`);
    skipped += 1;
    continue;
  }

  const args = ["publish", "--access", "public"];
  if (distTag) args.push("--tag", distTag);
  if (dryRun) args.push("--dry-run");
  else args.push("--provenance");

  console.log(`${dryRun ? "Dry-run publishing" : "Publishing"} ${spec}...`);
  run("npm", args, { cwd: dir, stdio: "inherit" });
  published += 1;
}

console.log(
  `\nDone: ${published} ${dryRun ? "would publish" : "published"}, ${skipped} skipped.`
);

function isPublished(name, version) {
  try {
    const out = execFileSync("npm", ["view", `${name}@${version}`, "version"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"]
    }).trim();
    return out === version;
  } catch (error) {
    const stderr = String(error.stderr ?? "");
    if (/\bE404\b|404 Not Found/i.test(stderr)) return false;
    fail(`Failed to check npm registry for ${name}@${version}:\n${stderr}`);
  }
}
