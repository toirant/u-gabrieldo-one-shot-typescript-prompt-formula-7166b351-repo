// One-Shot TypeScript Prompt Formula — make.fun bounty entry.
// Writes a reusable prompt formula to /output/entry.txt: the text a
// developer pastes to an AI coding agent to ship a clean, zero-bug
// TypeScript app in one shot. Deterministic: same input, same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "You are a senior TypeScript engineer building [APP]: [FEATURES] on [STACK]. Ship it in one pass, zero bugs.",
  "STRICT: tsconfig strict on. Never use any, as, @ts-ignore, @ts-expect-error, or non-null assertions. Every value typed; every branch exhaustive; no TODOs, stubs, or dead code.",
  "ERRORS: never swallow one — no empty catch, no log-and-continue. Throw typed errors or return Result<T, E>; handle every failure path.",
  "TESTS: test each feature first — one happy-path and one failure-path test per feature — and run them before calling anything done.",
  "GATE (non-negotiable): tsc --noEmit in strict mode and eslint with zero warnings must both pass.",
  "VERIFY: run build, lint, then tests; fix and re-run until all three are green; paste the passing output as proof. Never claim shipped while anything is red.",
  "PARAMS: fill [APP], [FEATURES], [STACK] before pasting. Variants: drop TESTS for a spike; tighten STRICT for prod. Unclear? Ask before guessing.",
];

const entry: string = lines.join("\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
