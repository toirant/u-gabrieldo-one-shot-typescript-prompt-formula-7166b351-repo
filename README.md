[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) [![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/toirant/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-repo/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) [![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/toirant/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-repo/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

# One-Shot TypeScript Prompt Formula

A make.fun bounty entry: a small TypeScript program (`main.ts`) that writes a reusable prompt formula to `/output/entry.txt` — the text a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot.

The formula sets the agent's role, names strict typing with no escape hatches, exhaustive error handling, test-first coverage, and a non-negotiable `tsc --noEmit` + zero-warning eslint gate, then spells out a verification loop (build, lint, test until green; show the passing output as proof) and stays reusable across projects through `[APP]`, `[FEATURES]` and `[STACK]` placeholders plus short variants.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (runs TypeScript directly). The output is deterministic: running twice produces byte-identical files (949 characters, inside the 1–1000 character gate).

## Bounty

[One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) on make.fun — free entry, $2 reward shared by the top 10.
