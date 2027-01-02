/**
 * Helpers shared by the release scripts.
 */

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL("..", import.meta.url));

export const versionPattern = /^\d+\.\d+\.\d+(-[\w.]+)?$/;

// Runs a command and returns its trimmed output, failing the script on error
export function run(command, args, options = {}) {
  try {
    return (
      execFileSync(command, args, {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
        ...options
      }) ?? ""
    ).trim();
  } catch (error) {
    const output = `${error.stdout ?? ""}${error.stderr ?? ""}`.trim();
    fail(`Command failed: ${command} ${args.join(" ")}\n${output}`);
  }
}

export function fail(message) {
  console.error(message);
  process.exit(1);
}

// Compares two versions by number, ranking a prerelease below its release
export function compare(a, b) {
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

// Returns the highest semver version from existing `v*` tags, or null if none
export function latestVersion({ stable = false, prefix = "" } = {}) {
  const version = run("git", ["tag", "--list", "v*"])
    .split("\n")
    .map((tag) => tag.slice(1))
    .filter((v) => versionPattern.test(v) && (!stable || !v.includes("-")))
    .sort(compare)
    .at(-1);
  return version ? `${prefix}${version}` : null;
}

// Returns glob workspace roots from package.json (e.g. ["packages"] from ["packages/*", "docs"])
export function workspaceRoots() {
  const pkg = JSON.parse(readFileSync(join(rootDir, "package.json"), "utf8"));
  const list = Array.isArray(pkg.workspaces)
    ? pkg.workspaces
    : (pkg.workspaces?.packages ?? []);
  return list
    .filter((entry) => entry.endsWith("/*"))
    .map((entry) => entry.slice(0, -2));
}

// Returns metadata for every workspace package declared in root package.json
export function workspacePackages() {
  const pkg = JSON.parse(readFileSync(join(rootDir, "package.json"), "utf8"));
  const list = Array.isArray(pkg.workspaces)
    ? pkg.workspaces
    : (pkg.workspaces?.packages ?? []);

  const dirs = [];
  for (const entry of list) {
    if (entry.endsWith("/*")) {
      const parent = join(rootDir, entry.slice(0, -2));
      if (!existsSync(parent)) continue;
      for (const dirent of readdirSync(parent, { withFileTypes: true })) {
        if (dirent.isDirectory()) dirs.push(join(parent, dirent.name));
      }
    } else {
      dirs.push(join(rootDir, entry));
    }
  }

  return dirs
    .sort()
    .map((dir) => ({ dir, pkgPath: join(dir, "package.json") }))
    .filter(({ pkgPath }) => existsSync(pkgPath))
    .map(({ dir, pkgPath }) => ({
      dir,
      pkgPath,
      pkg: JSON.parse(readFileSync(pkgPath, "utf8"))
    }));
}
