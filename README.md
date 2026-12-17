# ⚡ ShipGate v1.0 — Pre-Launch Security, Secret-Leak & AI-Slop Gate

> **Stop shipping leaked API keys, unbounded LLM cost bombs, and unfinished vibe-coded slop.**
> Zero-dependency local scanner (`< 300ms`, 100% offline) + native AI Agent Skills for **Claude Code, Cursor, Codex & Antigravity**.

![ShipGate Cover](./assets/cover.png)

### 🚀 **[Live Landing Page](https://efficiency-up.github.io/shipgate/)** · ⚡ **[Get ShipGate Complete Kit — $9 Launch Special](https://zhaoshengchi.gumroad.com/l/shipgate)**

---

## Why ShipGate?

Asking an AI coding agent *"check my repo for security bugs"* is probabilistic, slow, burns tokens, and routinely misses hidden `.env` / `.gitignore` mismatches or browser-exposed keys.

**ShipGate** pairs a **deterministic `< 300ms` local code probe** with a **native `/shipgate` Agent Skill auto-fix loop**:

1. **Scan in milliseconds (0 tokens, 0 cloud uploads)** — catches 34 real launch-killers across your entire repo.
2. **Inspect the interactive HTML Scorecard** — masked secret snippets, severity filters, and a **1-click Copy AI Auto-Fix Prompt** button.
3. **Auto-fix & re-verify** — run `/shipgate` in Claude Code / Antigravity (or Cursor rule) to apply surgical fixes and enforce a strict CI gate (`--ci --min-score 90`).

![Before vs After ShipGate](./assets/before-after.png)

---

## 🔍 34 Deterministic Checks Across 5 Pillars

| Pillar | What ShipGate Catches Before You Push |
| :--- | :--- |
| **🔐 Secrets & Client Leaks** | Hardcoded OpenAI, Anthropic, Gemini, Stripe Live (`sk_live_`), AWS, GitHub PAT, PEM keys, plaintext DB URIs, JWT / Supabase `service_role`, Slack/Discord webhooks, browser-leaked `NEXT_PUBLIC_*` / `VITE_*` secrets, and unignored or Git-tracked `.env` files |
| **🛡️ Security & Cost Bombs** | Unbounded LLM calls missing `max_tokens`, wide-open `cors()`, raw SQL template interpolation, XSS sinks (`dangerouslySetInnerHTML`, `innerHTML`, `v-html`), `eval()`, shell command injection, disabled TLS checks, forgotten `SKIP_AUTH = true` backdoors, hardcoded `localhost` URLs |
| **🧹 AI-Slop & Hygiene** | `Lorem ipsum` / placeholder copy, unfinished `TODO: implement` / `// ... rest of` stubs, silent empty `catch {}` blocks, leftover `debugger;`, excessive `console.log` spam, oversized >650-line "God Files", multi-MB unoptimized media assets |
| **🚀 Production Readiness** | Missing `.gitignore` rules for `.env` & `node_modules`, missing `.env.example`, missing/boilerplate `README.md`, missing `LICENSE` |
| **📣 Launch & SEO Basics** | Default boilerplate `<title>` (`Vite + React`, `Create Next App`), missing `<meta name="description">`, missing Open Graph (`og:title` / `og:image`) social preview cards, missing favicon & `robots.txt` |

---

## 📦 What's Inside the Kit (`shipgate-v1.0.0.zip`)

- **`bin/shipgate.mjs`** — Zero-dependency Node.js 18+ CLI scanner + interactive HTML scorecard + JSON & CI exit-code gate
- **4 Native Agent Skills** — Claude Code (`SKILL.md`), Cursor (`.cursor/rules/shipgate.mdc`), Antigravity (`SKILL.md`), Codex/Windsurf (`AGENTS_SHIPGATE.md`)
- **`scripts/install-skill.mjs`** — 1-command installer for any project or global `~/.claude/skills/`
- **`ci/shipgate-pr-gate.yml`** — Drop-in GitHub Actions PR blocker workflow
- **Vulnerable vs. Clean Demo Repos** — Test a live `24/100 BLOCKED → 100/100 READY TO SHIP` run in 2 seconds
- **Bonus**: Printable 1-Page Indie Hacker Launch-Day Checklist

---

## ⚡ Get Started

- **100% Local & Offline**: Zero telemetry, zero external dependencies, not a single byte leaves your machine.
- **Commercial Buyer License**: Pay once (`$9` Launch Special, regular `$29`), use across unlimited personal and client repositories.

👉 **[Download ShipGate Complete Kit ($9)](https://zhaoshengchi.gumroad.com/l/shipgate)**
