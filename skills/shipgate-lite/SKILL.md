---
name: shipgate-lite
description: Fast zero-dependency pre-launch secret-leak and hygiene gate for vibe-coded repos. Use before deploying or pushing to GitHub to run deterministic offline checks for leaked API keys, client-exposed NEXT_PUBLIC_/VITE_ secrets, unignored .env files, boilerplate titles, and Lorem ipsum, then fix all findings and re-verify.
---

# ShipGate Lite — Deterministic Pre-Launch Secret & Hygiene Gate

Run a fast, offline deterministic scan before pushing or deploying instead of relying on probabilistic LLM skimming.

## Workflow

### Step 1 — Run the Deterministic Scanner
Locate `scripts/shipgate-lite.mjs` inside this skill directory and run it against the current workspace root:

```bash
node <path-to-skill>/scripts/shipgate-lite.mjs . --ci
```

It runs offline in `< 50ms` with zero dependencies and checks 8 critical launch blockers:
1. Hardcoded OpenAI / Anthropic API keys (`sk-proj-...`, `sk-ant-...`)
2. Hardcoded Stripe Live keys (`sk_live_...`, `rk_live_...`)
3. Hardcoded Google / Gemini keys (`AIza...`)
4. Hardcoded AWS Access Key IDs (`AKIA...`)
5. Browser-exposed secrets (`NEXT_PUBLIC_*` / `VITE_*` / `REACT_APP_*` with secret names)
6. Unignored live `.env` files missing from `.gitignore`
7. Default boilerplate `<title>` (`Vite + React`, `Create Next App`, etc.)
8. Leftover `Lorem ipsum` placeholder text

### Step 2 — Apply Surgical Fixes
Fix every `CRITICAL` finding first, then `HIGH` findings:
- Move hardcoded secrets to server-only environment variables (`process.env.<NAME>`), document variable names in `.env.example`, and ensure `.env` and `.env*.local` are listed in `.gitignore`.
- Remove public browser prefixes (`NEXT_PUBLIC_` / `VITE_`) from secret keys and proxy calls through a backend route.
- If any real key was previously committed to Git, explicitly remind the user to **rotate the credential in the provider dashboard**.
- Replace boilerplate `<title>` and `Lorem ipsum` with real project copy.

### Step 3 — Re-Verify Gate Pass
Re-run the scanner in `--ci` mode and confirm exit code `0`:

```bash
node <path-to-skill>/scripts/shipgate-lite.mjs . --ci
```

Report every file edited and any keys the user should rotate manually.
