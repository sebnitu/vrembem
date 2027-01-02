#!/usr/bin/env node

/**
 * Runs an npm script or command across workspace packages in topological
 * dependency order, executing independent packages in parallel.
 *
 * Usage:
 *   node scripts/workspaces.mjs [options] <script> [args...]
 *   node scripts/workspaces.mjs [options] --exec <command> [args...]
 *
 * Options:
 *   --public           Skip private workspaces (e.g. docs)
 *   --concurrency <n>  Max parallel tasks per tier (default: CPU count)
 *   --exec             Run a command directly instead of an npm script
 */

import { spawn } from "node:child_process";
import { availableParallelism } from "node:os";
import { delimiter, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { fail, workspacePackages } from "./lib.mjs";

const rootDir = fileURLToPath(new URL("..", import.meta.url));
const usage =
  "Usage: node scripts/workspaces.mjs [--public] [--concurrency <n>] [--exec] <script|command> [args...]";

// Groups workspace packages into topological dependency tiers so each tier
// only depends on earlier tiers.
export function workspaceTiers(packages) {
  const byName = new Map(packages.map((entry) => [entry.pkg.name, entry]));
  const depsOf = new Map();

  for (const entry of packages) {
    const deps = new Set();
    for (const field of [
      "dependencies",
      "devDependencies",
      "peerDependencies",
      "optionalDependencies"
    ]) {
      for (const name of Object.keys(entry.pkg[field] ?? {})) {
        if (name !== entry.pkg.name && byName.has(name)) deps.add(name);
      }
    }
    depsOf.set(entry.pkg.name, deps);
  }

  const tiers = [];
  const remaining = new Set(byName.keys());
  while (remaining.size) {
    const ready = [...remaining].filter((name) =>
      [...depsOf.get(name)].every((dep) => !remaining.has(dep))
    );
    if (!ready.length) {
      fail(
        `Circular workspace dependency detected: ${[...remaining].join(", ")}`
      );
    }
    tiers.push(ready.map((name) => byName.get(name)));
    for (const name of ready) remaining.delete(name);
  }
  return tiers;
}

function parseCli(argv) {
  let publicOnly = false;
  let execMode = false;
  let concurrency = availableParallelism();

  let i = 0;
  while (i < argv.length) {
    const arg = argv[i];
    if (arg === "--public") {
      publicOnly = true;
      i += 1;
    } else if (arg === "--exec") {
      execMode = true;
      i += 1;
      break;
    } else if (arg === "--concurrency") {
      const value = Number(argv[i + 1]);
      if (!Number.isInteger(value) || value < 1) {
        fail(`Invalid --concurrency value "${argv[i + 1]}".\n${usage}`);
      }
      concurrency = value;
      i += 2;
    } else if (arg === "--") {
      i += 1;
      break;
    } else if (arg.startsWith("-")) {
      fail(`Unknown option: ${arg}\n${usage}`);
    } else {
      break;
    }
  }

  const [target, ...rest] = argv.slice(i);
  if (!target) fail(usage);
  return { publicOnly, execMode, concurrency, target, rest };
}

function spawnTask(command, args, cwd, env) {
  return new Promise((resolvePromise) => {
    const child = spawn(command, args, {
      cwd,
      env,
      stdio: ["ignore", "pipe", "pipe"]
    });
    const chunks = [];
    child.stdout.on("data", (chunk) => chunks.push(chunk));
    child.stderr.on("data", (chunk) => chunks.push(chunk));
    child.on("error", (error) => {
      resolvePromise({ code: 1, output: error.message });
    });
    child.on("close", (code) => {
      resolvePromise({
        code: code ?? 1,
        output: Buffer.concat(chunks).toString("utf8")
      });
    });
  });
}

async function main() {
  const { publicOnly, execMode, concurrency, target, rest } = parseCli(
    process.argv.slice(2)
  );

  const packages = workspacePackages().filter(
    (entry) =>
      (!publicOnly || !entry.pkg.private) &&
      (execMode || Boolean(entry.pkg.scripts?.[target]))
  );

  const tiers = workspaceTiers(packages);
  const binDir = join(rootDir, "node_modules", ".bin");
  const env = {
    ...process.env,
    PATH: process.env.PATH ? `${binDir}${delimiter}${process.env.PATH}` : binDir
  };

  for (const tier of tiers) {
    let index = 0;
    let failed = false;

    const worker = async () => {
      while (index < tier.length && !failed) {
        const entry = tier[index++];
        const command = execMode ? target : "npm";
        const args = execMode
          ? rest
          : ["run", target, ...(rest.length ? ["--", ...rest] : [])];

        const { code, output } = await spawnTask(command, args, entry.dir, env);
        const trimmed = output.trim();
        if (code !== 0) {
          failed = true;
          console.error(`\n✖ ${entry.pkg.name}`);
          if (trimmed) console.error(trimmed);
          continue;
        }
        console.log(`✓ ${entry.pkg.name}`);
        if (trimmed && execMode) console.log(trimmed);
      }
    };

    await Promise.all(
      Array.from({ length: Math.min(concurrency, tier.length) }, worker)
    );
    if (failed) process.exit(1);
  }
}

if (
  process.argv[1] &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1])
) {
  await main();
}
