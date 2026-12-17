#!/usr/bin/env node
/**
 * ShipGate Lite (Open Source, MIT) — Fast Offline Pre-Launch Secret & Hygiene Scanner
 * Zero external dependencies. Requires Node.js 18+.
 *
 * Checks 8 critical pre-launch failure modes in milliseconds:
 *   1. Hardcoded OpenAI / Anthropic API keys
 *   2. Hardcoded Stripe Live keys (sk_live_ / rk_live_)
 *   3. Hardcoded Google / Gemini API keys (AIza...)
 *   4. Hardcoded AWS Access Key IDs (AKIA...)
 *   5. Client-exposed secrets (NEXT_PUBLIC_* / VITE_* / REACT_APP_* secret vars)
 *   6. Live .env file not excluded in .gitignore (or missing .gitignore)
 *   7. Default boilerplate page <title> ("Vite + React", "Create Next App", etc.)
 *   8. Leftover "Lorem ipsum" placeholder copy
 *
 * Usage:
 *   node shipgate-lite.mjs [targetDir] [--ci]
 *
 * Full 34-check edition (LLM cost bombs, CORS, SQL/XSS, God files, OG SEO,
 * Interactive HTML Scorecard, 1-click Auto-Fix Prompt, 4-Agent Skills & CI Gate):
 *   https://zhaoshengchi.gumroad.com/l/shipgate
 */

import fs from 'node:fs';
import path from 'node:path';

const VERSION = '1.0.0-lite';

const IGNORE_DIRS = new Set([
  'node_modules', '.git', '.next', '.nuxt', '.svelte-kit', '.vercel',
  '.turbo', '.cache', 'dist', 'build', 'out', 'coverage', '__pycache__',
  '.venv', 'venv', 'vendor', 'target',
]);

const IGNORE_FILES = new Set([
  'package-lock.json', 'pnpm-lock.yaml', 'yarn.lock', 'bun.lockb',
  'shipgate-lite.mjs', 'shipgate.mjs',
]);

const TEXT_EXTS = new Set([
  '.js', '.mjs', '.cjs', '.jsx', '.ts', '.tsx', '.py', '.go', '.rb', '.php',
  '.html', '.htm', '.vue', '.svelte', '.astro', '.json', '.yaml', '.yml',
  '.toml', '.env', '.md', '.txt', '.sh',
]);

const isTTY = process.stdout.isTTY;
const c = {
  reset:  isTTY ? '\x1b[0m'  : '',
  bold:   isTTY ? '\x1b[1m'  : '',
  red:    isTTY ? '\x1b[31m' : '',
  green:  isTTY ? '\x1b[32m' : '',
  yellow: isTTY ? '\x1b[33m' : '',
  cyan:   isTTY ? '\x1b[36m' : '',
  gray:   isTTY ? '\x1b[90m' : '',
};

function isPlaceholder(val) {
  const s = (val || '').toLowerCase();
  return (
    s.includes('your_') || s.includes('your-') || s.includes('replace_me') ||
    s.includes('changeme') || s.includes('placeholder') || s.includes('example_key') ||
    /^(x{6,}|0{6,}|1{6,}|\*{6,})$/i.test(val.replace(/^(sk[-_](live|test|proj|ant)[-_]|AIza)/i, ''))
  );
}

function maskLine(line) {
  let s = line.trim();
  if (s.length > 120) s = s.slice(0, 117) + '...';
  return s.replace(
    /(sk-(?:proj-|ant-)?|sk_live_|rk_live_|AIza|AKIA)([A-Za-z0-9_\-]{5})([A-Za-z0-9_\-]{5,})/g,
    (_, pfx, head, tail) => `${pfx}${head}${'•'.repeat(Math.min(10, tail.length))}${tail.slice(-3)}`
  );
}

function walk(rootDir) {
  const out = [];
  function visit(dir) {
    let entries;
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entries) {
      const full = path.join(dir, e.name);
      const rel = path.relative(rootDir, full).replace(/\\/g, '/');
      if (e.isDirectory()) {
        if (!IGNORE_DIRS.has(e.name)) visit(full);
      } else if (e.isFile()) {
        if (IGNORE_FILES.has(e.name) || e.name.endsWith('.min.js') || e.name.endsWith('.map')) continue;
        const ext = path.extname(e.name).toLowerCase();
        const isEnv = e.name === '.env' || e.name.startsWith('.env.');
        if (isEnv || TEXT_EXTS.has(ext) || e.name === '.gitignore') {
          let size = 0;
          try { size = fs.statSync(full).size; } catch { continue; }
          if (size <= 1024 * 1024) out.push({ full, rel, name: e.name, ext, isEnv });
        }
      }
    }
  }
  visit(rootDir);
  return out;
}

function scan(targetDir) {
  const t0 = Date.now();
  const root = path.resolve(targetDir);
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    throw new Error(`Directory not found: ${root}`);
  }

  const files = walk(root);
  const findings = [];
  const gitignorePath = path.join(root, '.gitignore');
  const hasGitignore = fs.existsSync(gitignorePath);
  const gitignoreText = hasGitignore ? fs.readFileSync(gitignorePath, 'utf8') : '';
  const envIgnored = hasGitignore && /(^|\n)\s*\.env(\*|\.\*|\b)/m.test(gitignoreText);

  const liveEnvFiles = files.filter((f) => f.isEnv && !/(\.example|\.sample|\.template)$/i.test(f.name));
  for (const ef of liveEnvFiles) {
    if (!envIgnored) {
      findings.push({
        id: 'SEC-009', severity: 'CRITICAL', file: ef.rel, line: null,
        title: `Live secret file "${ef.rel}" is NOT excluded by .gitignore`,
        snippet: '',
        fix: `Add "${ef.name}" to .gitignore before pushing.`,
      });
    }
  }

  const SECRET_RULES = [
    { id: 'SEC-001', title: 'Hardcoded OpenAI / Anthropic API Key', re: /\b(sk-proj-[A-Za-z0-9_-]{20,}|sk-ant-api\d{2}-[A-Za-z0-9_-]{20,}|sk-[A-Za-z0-9]{32,})\b/, fix: 'Move to server-side process.env and rotate key.' },
    { id: 'SEC-002', title: 'Hardcoded Stripe Live Key', re: /\b([sr]k_live_[0-9A-Za-z]{16,})\b/, fix: 'Move to process.env.STRIPE_SECRET_KEY and roll key in Stripe.' },
    { id: 'SEC-003', title: 'Hardcoded Google / Gemini API Key', re: /\b(AIza[0-9A-Za-z_-]{32,})\b/, fix: 'Move to server-side env var and restrict key in Google Cloud.' },
    { id: 'SEC-004', title: 'Hardcoded AWS Access Key ID', re: /\b(AKIA[0-9A-Z]{16})\b/, fix: 'Deactivate key in AWS IAM and inject via environment.' },
  ];

  let totalLines = 0;

  for (const f of files) {
    let text;
    try { text = fs.readFileSync(f.full, 'utf8'); } catch { continue; }
    if (text.includes('\u0000')) continue;

    const lines = text.split(/\r?\n/);
    totalLines += lines.length;
    const isExample = /(\.example|\.sample|\.template)$/i.test(f.name);
    const safeIgnoredEnv = f.isEnv && !isExample && envIgnored;

    lines.forEach((line, idx) => {
      const lineNo = idx + 1;

      // Browser-exposed secret env vars
      const pubM = line.match(/\b((?:NEXT_PUBLIC_|VITE_|REACT_APP_|PUBLIC_)[A-Z0-9_]*(?:SECRET|SERVICE_ROLE|PRIVATE_KEY|OPENAI_API_KEY|OPENAI_KEY|ANTHROPIC_API_KEY|GEMINI_API_KEY|STRIPE_SECRET|DB_PASSWORD))\b/);
      if (pubM && !/STRIPE_PUBLISHABLE|SUPABASE_ANON/i.test(pubM[1])) {
        findings.push({
          id: 'SEC-008', severity: 'CRITICAL', file: f.rel, line: lineNo,
          title: `Secret exposed to browser bundle via "${pubM[1]}"`,
          snippet: maskLine(line),
          fix: 'Remove public prefix, call API from a backend route, and rotate the key.',
        });
      }

      // Direct hardcoded keys
      if (!safeIgnoredEnv) {
        for (const r of SECRET_RULES) {
          const m = line.match(r.re);
          if (m && !isPlaceholder(m[0])) {
            findings.push({
              id: r.id, severity: 'CRITICAL', file: f.rel, line: lineNo,
              title: r.title, snippet: maskLine(line), fix: r.fix,
            });
          }
        }
      }

      // Lorem ipsum
      if (!f.isEnv && /\b(lorem ipsum|dolor sit amet)\b/i.test(line)) {
        findings.push({
          id: 'SLP-001', severity: 'HIGH', file: f.rel, line: lineNo,
          title: 'Placeholder Lorem Ipsum copy left in source',
          snippet: maskLine(line),
          fix: 'Replace placeholder copy with real product text.',
        });
      }
    });

    // Boilerplate HTML title
    if (f.ext === '.html' || /(?:layout|app|head)\.[jt]sx?$/i.test(f.name)) {
      const tm = text.match(/<title[^>]*>([^<]+)<\/title>/i);
      if (tm && /^(vite \+ react|create next app|react app|vite app|document|untitled)$/i.test(tm[1].trim())) {
        const lineNo = text.slice(0, tm.index).split(/\r?\n/).length;
        findings.push({
          id: 'SEO-001', severity: 'HIGH', file: f.rel, line: lineNo,
          title: `Default boilerplate <title> ("${tm[1].trim()}")`,
          snippet: maskLine(lines[lineNo - 1] || tm[0]),
          fix: 'Replace with your product name and clear value proposition.',
        });
      }
    }
  }

  return {
    root,
    durationMs: Date.now() - t0,
    fileCount: files.length,
    totalLines,
    findings,
  };
}

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('\nShipGate Lite (Open Source) — Usage: node shipgate-lite.mjs [targetDir] [--ci]\n');
  process.exit(0);
}

const ciMode = args.includes('--ci');
const targetDir = args.find((a) => !a.startsWith('-')) || '.';

try {
  const res = scan(targetDir);
  const crits = res.findings.filter((f) => f.severity === 'CRITICAL').length;
  const highs = res.findings.filter((f) => f.severity === 'HIGH').length;

  console.log(`\n${c.bold}${c.cyan}⚡ ShipGate Lite v${VERSION}${c.reset} ${c.gray}(8/34 core checks · ${res.fileCount} files · ${res.totalLines} lines · ${res.durationMs}ms)${c.reset}`);
  console.log(`${c.gray}────────────────────────────────────────────────────────────────────────${c.reset}`);

  if (res.findings.length === 0) {
    console.log(`  ${c.green}${c.bold}✓ Passed all 8 Lite checks!${c.reset} Zero leaked keys, unignored .env, or boilerplate leftovers detected.`);
  } else {
    console.log(`  Found ${c.red}${crits} Critical${c.reset} · ${c.yellow}${highs} High${c.reset}\n`);
    for (const f of res.findings) {
      const col = f.severity === 'CRITICAL' ? c.red : c.yellow;
      const loc = f.line ? `${f.file}:${f.line}` : f.file;
      console.log(`  ${col}${c.bold}[${f.severity.padEnd(8)}]${c.reset} ${c.gray}${f.id}${c.reset} ${c.bold}${f.title}${c.reset}`);
      console.log(`             ${c.cyan}${loc}${c.reset}`);
      if (f.snippet) console.log(`             ${c.gray}${f.snippet}${c.reset}`);
      console.log(`             ${c.green}Fix:${c.reset} ${f.fix}\n`);
    }
  }

  console.log(`${c.gray}────────────────────────────────────────────────────────────────────────${c.reset}`);
  console.log(`${c.bold}🔒 Want full pre-launch protection (all 34 checks)?${c.reset}`);
  console.log(`   Adds: Unbounded LLM cost bombs, open CORS, SQL/XSS/eval sinks, auth bypasses,`);
  console.log(`   empty catch{}, God files, OG/SEO audit, Interactive HTML Scorecard, 1-Click`);
  console.log(`   Auto-Fix Prompt, native Skills (Claude Code/Cursor/Codex/Antigravity) & CI Gate.`);
  console.log(`   ${c.cyan}→ ShipGate Complete Kit ($9 one-time): https://zhaoshengchi.gumroad.com/l/shipgate${c.reset}\n`);

  if (ciMode && crits > 0) process.exit(1);
} catch (err) {
  console.error(`${c.red}Error:${c.reset} ${err.message}`);
  process.exit(2);
}
