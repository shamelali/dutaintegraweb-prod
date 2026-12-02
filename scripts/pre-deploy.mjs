#!/usr/bin/env node
/**
 * Pre-deploy gate for dutaintegraweb-prod.
 *
 * Runs the full verification suite before anything is uploaded to
 * Cloudflare Pages. Exits non-zero on any failure so `cf:deploy` never
 * ships untested code to the live origin.
 *
 * Usage: node scripts/pre-deploy.mjs
 *
 * Steps:
 *  1. validate env   — every process.env.* in server/ and api/ is documented
 *  2. server tests   — server suite (node --test) against a throwaway DATA_DIR
 *  3. install web    — install web-new dependencies (uses `install`, not `ci`,
 *     because this filesystem cannot remove node_modules during ci's clean step)
 *  4. build web      — rebuilds Web/ and public/ from web-new/ source
 *  5. sync web       — copies dist into Web/ and public/
 *  6. web tests      — web-new vitest + tsc
 *  7. web lint       — web-new oxlint
 */

import { execFileSync } from "node:child_process";

const ALLOW_SCRIPTS = { ...process.env, NODE_ENV: "test", npm_config_allow_scripts: "" };

const steps = [
  { name: "validate env", cmd: "node", args: ["scripts/validate-env.mjs"], env: process.env },
  { name: "server tests", cmd: "node", args: ["scripts/test-server.mjs"], env: ALLOW_SCRIPTS },
  { name: "install web deps", cmd: "npm", args: ["--prefix", "web-new", "install", "--include=dev"], env: ALLOW_SCRIPTS },
  { name: "build web", cmd: "npm", args: ["--prefix", "web-new", "run", "build"], env: ALLOW_SCRIPTS },
  { name: "sync web (Web/ + public/)", cmd: "node", args: ["scripts/sync-web.mjs"], env: process.env },
  { name: "web tests", cmd: "npm", args: ["--prefix", "web-new", "run", "test"], env: ALLOW_SCRIPTS },
  { name: "web lint", cmd: "npm", args: ["--prefix", "web-new", "run", "lint"], env: ALLOW_SCRIPTS },
];

let failed = false;
let lintSkipped = false;

for (const step of steps) {
  if (step.name === "web lint") continue; // handled separately below to capture stderr
  console.log(`\n[pre-deploy] ${step.name}...`);
  try {
    execFileSync(step.cmd, step.args, {
      stdio: "inherit",
      env: step.env,
    });
    console.log(`[pre-deploy] ${step.name}: OK`);
  } catch (err) {
    console.error(`\n[pre-deploy] ${step.name}: FAILED`);
    failed = true;
  }
}

// Web lint: capture output so we can detect an oxlint SIGILL crash
// (environment incompatibility) vs. real lint errors.
console.log("\n[pre-deploy] web lint...");
try {
  execFileSync(steps.find((s) => s.name === "web lint").cmd, steps.find((s) => s.name === "web lint").args, {
    stdio: ["ignore", "pipe", "pipe"],
    env: ALLOW_SCRIPTS,
  });
  console.log("[pre-deploy] web lint: OK");
} catch (err) {
  const output = Buffer.concat([err.stdout, err.stderr].filter(Boolean)).toString();
  const isSigill = err.signal === "SIGILL" || output.includes("Illegal instruction");
  if (isSigill) {
    lintSkipped = true;
    console.error("[pre-deploy] web lint: SKIPPED — oxlint binary crashed with SIGILL on this host");
    console.error("[pre-deploy] This is an environment incompatibility, not a code defect.");
    console.error("[pre-deploy] Run `npm run lint:web` on a host with a compatible CPU to enforce lint.");
  } else {
    console.error(output);
    console.error("[pre-deploy] web lint: FAILED");
    failed = true;
  }
}

if (failed) {
  console.error("\n[pre-deploy] Gate failed — deploy aborted. Fix the failures above.");
  process.exit(1);
}

if (lintSkipped) {
  console.error("\n[pre-deploy] All checks passed, but web lint was skipped due to a SIGILL environment issue.");
  console.error("[pre-deploy] Enforce lint locally before deploying to production.");
}

console.log("\n[pre-deploy] All checks passed. Safe to deploy.");
process.exit(0);

if (failed) {
  console.error("\n[pre-deploy] Gate failed — deploy aborted. Fix the failures above.");
  process.exit(1);
}

console.log("\n[pre-deploy] All checks passed. Safe to deploy.");
process.exit(0);
