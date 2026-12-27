# AGENTS.md

## Layout & source of truth
- All source lives in `web/`. The repository root is the deployable static site.
- Root `index.html`, `assets/app/`, `assets/brand/`, and `samples/` are **build artifacts** committed for static hosting — never edit them by hand. Edit `web/src/` (and `web/public/` for brand icons / `sample.docx`), then rebuild.
- No backend, no database. Algorithms run in the browser: `web/src/lib/rag.ts`, `optimizer.ts`, `agentDemo.ts`. Word2MD POSTs uploads directly to `https://word2md-online.onrender.com/convert`.
- Hash routing (`createWebHashHistory`); routes/titles in `web/src/router.ts`. Views in `web/src/views/`.
- Demo corpus, companies, and portfolio data are synthetic/fictional; do not treat them as real data.

## Commands (run from `web/`)
```bash
pnpm install
pnpm dev          # 127.0.0.1:5173
pnpm verify       # cross-checks TS ports against Python reference results (tsx scripts/verify.ts)
pnpm build        # vue-tsc --noEmit && clean-output && vite build
```
- `pnpm build` deletes and rewrites root `assets/app`, `assets/brand`, `samples`, and `index.html` via `web/scripts/clean-output.mjs` + Vite `outDir: '..'`. A broken type check fails the build before any files are touched.
- `pnpm verify` contains hard-coded numeric expectations ported from the Python repos (chunk count/order, exact extractive answer text, rerank behavior, optimizer weights/iterations/objective, agent trace seqs). Treat these as the cross-language contract; do not loosen/update expectations casually when changing algorithms.
- Package manager is pnpm (pinned `pnpm@12.30.1`); Node 24 in CI. No lint/format script.
- Tailwind CSS 4 via `@tailwindcss/vite` plugin — no `tailwind.config` file.

## Tests
- `pnpm verify` is the required check; CI runs `pnpm verify` then `pnpm build`, and asserts `../index.html` and `../assets/app` exist.
- E2E is optional and not in CI: serve repo root (`python3 -m http.server 4173 --bind 127.0.0.1`), then `node scripts/e2e.mjs` from `web/`. Uses playwright-core; needs a local Edge/Chromium, override with `BROWSER_PATH` and `BASE_URL`. It asserts exact UI strings/numbers, so UI copy changes require updating it.

## Data generation gotcha
- `web/scripts/generate_data.py` is not runnable from this repo alone: it expects sibling repos under `web.parent.parent / "Training Course Project"` and `numpy`. Generated JSON in `web/src/data/` is committed; edit generated data only via this script or tolerate the path mismatch.

## Conventions
- Path alias `@/*` -> `web/src/*` (vite + tsconfig).
- UI copy and comments are in Chinese; match existing style.
- Code changes that affect algorithm results must keep `pnpm verify` passing; README's "已做的核对" summarizes the expected values.
