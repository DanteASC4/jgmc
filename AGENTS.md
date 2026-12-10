# AGENTS.md

## Repo shape
- Deno workspace monorepo for the `@jgmc` chart libraries. `deno.json` is the source of truth; there is no root `package.json`.
- Members: `packages/core` (math/types/defaults, no DOM), `packages/vanilla` (returns SVG strings), `packages/react` (React SVG components), `packages/svelte` (Svelte 5 runes components), `e2e/gallery` (local gallery server).
- `e2e/test-svelte-ts` and `e2e/test-vanilla-ts-anim` are standalone Vite/pnpm apps, not workspace members.
- Entrypoints are `packages/*/mod.ts`. Chart math belongs in `core`; each renderer reimplements only element creation.
- Svelte is WIP: only `BarChart` is exported from `packages/svelte/src/lib/index.ts` (other components exist but are unexported).
- `packages/ascii` is empty; `packages/webgpu` is not in the workspace. `docs/` is a deployed build from a separate repo — don't edit it.

## Commands
- Setup: `deno install` (`nodeModulesDir: "manual"`), then per-package tests.
- Verification before finishing: `deno task check:dry` (Biome, no writes; currently clean).
- Tests: `deno task test:core`, `deno task test:vanilla`, `deno task test:react`; Svelte: `deno task --cwd=packages/svelte test` (Vitest browser mode via Playwright Chromium against `e2e/test-svelte-ts`).
- One test file: `deno test --allow-write --allow-read --allow-env packages/vanilla/tests/barchart.test.ts` (add `--filter "test name"` to narrow).
- `deno task test:one` and `dev:one` are hardcoded example paths, not parameterized selectors.
- `deno task test:all` / `go` are watch/dev orchestrators; the gallery task starts a server and never exits — don't use them as a pass/fail check.
- Formatting: `deno task check` (write) or `check:unsafe`; `format` / `lint` exist separately. Biome covers `.ts/.tsx` only. Svelte files use Prettier: `deno task --cwd=packages/svelte format`.

## Testing / gallery gotchas
- Package tests call `buildGalleryPage`, which writes `../../e2e/gallery/out/*.html` relative to the **current working directory**. Run them with cwd inside the package (`deno task --cwd=packages/vanilla test`) so pages land in this repo; root-level tasks resolve that path outside the repo (two levels above the root).
- Set `BUILD=true` (or `1`) in the environment to skip gallery writes.
- Root `tests/` is legacy: most files and `tests/speed/*.bench.ts` import the removed `../src/*`. Only `tests/helpers.ts` is live and is imported by package tests — don't move or delete it. As a result `deno task cov`, `bench1k`, and `examplebuild` are stale.
- Vanilla tests assert exact SVG strings; React tests render via `react-dom/server` and assert static markup. Changes to `core` calculations usually need both suites updated.

## Build / release
- `deno task build:core <version>`, then `deno task build:subpackages <version>` (or `build:subpackages:local`); output goes to gitignored `npm/`. Publish `core` before the others.
- `build:core` only clears existing `npm/core` entries — it expects `npm/core` to already exist.
- `build:subpackages` also runs `svelte-check` and `svelte-package`, so `packages/svelte` npm deps must be installed.
- Keep package versions in `packages/*/deno.json` and `packages/svelte/package.json` in sync with the release arg manually.

## Core → Svelte caveat
- `packages/svelte` resolves `@jgmc/core` through `node_modules` to a compiled copy under `node_modules/.deno` (root `links: ["./npm/core"]`), not the workspace source. After changing `core`, run `deno task build:core <version>` + `deno install` before trusting `packages/svelte` checks/tests.

## Conventions
- Tabs, LF endings, double quotes, no final newline (Biome + `.editorconfig` + Svelte Prettier config).
- Root README's project tree is stale; trust `deno.json` and `scripts/`.
- `temp/` is gitignored scratch. Notes there (including `temp/AGENTS.md`, `temp/PUBLISHING.md`) can be outdated — verify against current config/scripts.
