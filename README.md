# ⚡ ShipGate — Pre-Launch Security, Secret-Leak & AI-Slop Gate

> **Stop shipping leaked API keys, unbounded LLM cost bombs, and unfinished vibe-coded slop.**
> Zero-dependency deterministic offline scanner (`< 20ms`) + native AI Agent Skill for **Claude Code, Cursor, Codex & Antigravity**.

![ShipGate Cover](./assets/cover.png)

### 🚀 **[Live Landing Page](https://efficiency-up.github.io/shipgate/)** · ⚡ **[Get Complete Kit (34 Checks + HTML Scorecard) — $9](https://zhaoshengchi.gumroad.com/l/shipgate)**

---

## ⚡ Try ShipGate Lite Free in 10 Seconds (Open Source, MIT)

### Option 1 — Install as an AI Agent Skill (Claude Code / Cursor / Codex / Antigravity)
```bash
npx skills add Efficiency-Up/shipgate
```
*(Follows the open Agent Skills `SKILL.md` standard — installs `shipgate-lite` with its bundled zero-dependency offline scanner.)*

### Option 2 — Run Directly in Any Terminal (Zero `npm install`, Node 18+)
```bash
curl -fsSL https://efficiency-up.github.io/shipgate/shipgate-lite.mjs -o shipgate-lite.mjs
node shipgate-lite.mjs . --ci
```

100% offline. Zero dependencies. Zero code uploaded. Scans your repo in **< 20ms**.

![Before vs After ShipGate](./assets/before-after.png)

---

## Why Deterministic Checks + Agent Skill?

Asking an AI coding agent *"check my repo for security bugs"* is probabilistic, slow, burns tokens, and routinely misses hidden `.env` / `.gitignore` mismatches or client-exposed `NEXT_PUBLIC_*` keys.

**ShipGate** splits the job cleanly:
1. **Deterministic local hard probe (`< 20ms`, 0 tokens)** — catches exact `file:line` blockers with zero hallucinations.
2. **Native `/shipgate` Agent Skill loop** — feeds verified findings into your coding agent to apply minimal surgical fixes and re-runs `--ci` until exit code `0`.

---

## 🔍 Free Lite vs. ShipGate Complete Kit ($9 One-Time)

| Feature | ShipGate Lite (Free, MIT) | ShipGate Complete Kit ($9) |
| :--- | :---: | :---: |
| **Zero-dependency offline CLI (`< 20ms`)** | ✅ | ✅ |
| **Secrets**: OpenAI, Anthropic, Stripe Live, Google/Gemini, AWS, `NEXT_PUBLIC_*` / `VITE_*`, unignored `.env` | ✅ (6 rules) | ✅ (11 rules incl. GitHub PAT, PEM keys, DB URIs, JWT/Supabase `service_role`, Slack/Discord webhooks, Git-tracked `.env` check) |
| **Security & LLM Cost Bombs**: missing `max_tokens`, open CORS `*`, SQL injection, XSS sinks, `eval()`, command injection, TLS bypass, `SKIP_AUTH=true`, hardcoded `localhost` | — | ✅ (9 rules) |
| **AI-Slop & Hygiene**: `Lorem ipsum`, `TODO: implement` stubs, empty `catch {}`, `debugger;`, console spam, >650-line God files, bloated media | Partial (`Lorem ipsum`) | ✅ (7 rules) |
| **Repo & Launch SEO**: `.gitignore`, `.env.example`, `README.md`, `LICENSE`, boilerplate `<title>`, meta description, OG social cards, favicon, `robots.txt` | Partial (`<title>`) | ✅ (7 rules) |
| **Interactive Dark HTML Scorecard + 1-Click AI Auto-Fix Prompt** | — | ✅ |
| **4 Native Agent Skills** (Claude Code, Cursor `.mdc`, Antigravity, Codex) + 1-Command Installer | Lite Skill | ✅ Full Auto-Fix Loop |
| **Drop-in GitHub Actions PR Blocker Workflow + Demo Repos + Launch Checklist** | — | ✅ |

👉 **[Upgrade to ShipGate Complete Kit — $9 Launch Special (Regular $29)](https://zhaoshengchi.gumroad.com/l/shipgate)**
*(One-time payment · Instant ZIP download · Commercial license for unlimited personal & client repos)*

---

## License

- `shipgate-lite.mjs` and `skills/shipgate-lite/` in this repository are open-source under the [MIT License](./LICENSE).
- The 34-check Complete Kit (`shipgate-v1.0.0.zip`) is licensed under the Commercial Buyer License via [Gumroad](https://zhaoshengchi.gumroad.com/l/shipgate).
