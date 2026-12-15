#!/usr/bin/env node
// House-rules linter for websites and web apps. Zero dependencies.
//
// Usage:
//   node site-lint.mjs [dir=.] [--mode=site|app] [--config=path] [--json]
//
// Config (optional): .sitelintrc.json in the scanned dir or the current dir.
// Ignore patterns are relative to the folder that holds the config file.
// {
//   "mode": "site",                       // "site" = marketing/public site, "app" = app UI (skips page-level SEO, footer, animation checks)
//   "ignore": ["src/legacy/**", "**/*.stories.tsx"],
//   "rules": { "use-dvh": "off", "img-dimensions": "error" }   // "off" | "info" | "warn" | "error"
// }
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative, resolve, dirname } from 'node:path';

const args = process.argv.slice(2);
const flag = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=').slice(1).join('=');
const root = resolve(args.find((a) => !a.startsWith('--')) ?? '.');
const asJson = args.includes('--json');

// ---------- config ----------
const configPath = flag('config') ?? [join(root, '.sitelintrc.json'), resolve('.sitelintrc.json')].find((p) => existsSync(p));
let config = {};
if (configPath) {
  try { config = JSON.parse(readFileSync(configPath, 'utf8')); }
  catch (e) { console.error(`site-lint: cannot parse ${configPath}: ${e.message}`); process.exit(2); }
}
const mode = flag('mode') ?? config.mode ?? 'site';
if (!['site', 'app'].includes(mode)) { console.error(`site-lint: unknown mode "${mode}" (use site or app)`); process.exit(2); }
const ruleLevels = config.rules ?? {};
const globToRe = (g) => new RegExp('^' + g
  .replace(/[.+^${}()|[\]\\]/g, '\\$&')
  .replace(/\*\*\//g, '\u0000')   // "**/" = any number of folders
  .replace(/\*\*/g, '\u0001')     // trailing "**" = anything
  .replace(/\*/g, '[^/]*')
  .replace(/\?/g, '[^/]')
  .replace(/\u0000/g, '(?:.*/)?')
  .replace(/\u0001/g, '.*') + '$');
const ignoreRes = (config.ignore ?? []).map(globToRe);
// ignore patterns are relative to the config file folder (or the scanned folder when there is no config)
const ignoreBase = configPath ? dirname(resolve(configPath)) : root;
const isIgnored = (abs) => { const rel = relative(ignoreBase, abs).replace(/\\/g, '/'); return ignoreRes.some((re) => re.test(rel)); };

// ---------- collect files ----------
const EXT = new Set(['.html', '.htm', '.jsx', '.tsx', '.js', '.ts', '.vue', '.svelte', '.astro', '.php', '.css', '.scss', '.md', '.mdx', '.njk', '.liquid', '.hbs']);
const SKIP = new Set(['node_modules', '.git', '.next', 'dist', 'build', 'out', '.nuxt', '.svelte-kit', '.astro', 'vendor', 'coverage', '.vercel', '.turbo', '.claude', 'public', 'storybook-static', 'playwright-report', 'test-results']);
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    if (isIgnored(p)) continue;
    const s = statSync(p);
    if (s.isDirectory()) walk(p);
    else if (EXT.has(extname(name)) && s.size < 1_000_000 && !/\.min\.|lock|\.d\.ts$|\.(test|spec)\.[jt]sx?$/.test(name)) files.push(p);
  }
})(root);

// ---------- helpers ----------
const findings = [];
const add = (level, file, line, rule, msg) => {
  const lvl = ruleLevels[rule] ?? level;
  if (lvl === 'off') return;
  findings.push({ level: lvl, file: file ? relative(root, file).replace(/\\/g, '/') || '.' : '(project)', line, rule, msg });
};
const lineOf = (text, idx) => text.slice(0, idx).split('\n').length;
const isMarkup = (f) => /\.(html?|jsx|tsx|vue|svelte|astro|php|njk|liquid|hbs|mdx?)$/.test(f);
const isStyle = (f) => /\.(s?css|vue|svelte|astro|html?|jsx|tsx)$/.test(f);
const isCode = (f) => /\.(jsx|tsx|js|ts|vue|svelte|astro)$/.test(f);

let allStyle = '';
let allCode = '';
const outlineHits = [];
const seen = { htmlDoc: false, viewport: false, description: false, canonical: false, lang: false, footer: false };

// ---------- per-file checks ----------
for (const f of files) {
  const t = readFileSync(f, 'utf8');
  if (isStyle(f)) allStyle += t + '\n';
  if (isCode(f)) allCode += t + '\n';

  // Em dashes in content (all modes)
  for (const m of t.matchAll(/—|&mdash;|&#8212;|\\u2014/g)) add('error', f, lineOf(t, m.index), 'no-em-dash', 'Em dash found. Use a comma, colon, period or parentheses.');

  // Hardcoded copyright year (all modes)
  for (const m of t.matchAll(/(©|&copy;|copyright)\s*(\d{4})/gi)) {
    const near = t.slice(m.index, m.index + 120);
    if (!/getFullYear|date\(|now\(|year\}|Year\b/.test(near)) add('error', f, lineOf(t, m.index), 'footer-year', `Hardcoded year ${m[2]}. Generate it (new Date().getFullYear()).`);
  }

  if (isMarkup(f)) {
    if (/<footer\b|<Footer\b/.test(t)) seen.footer = true;
    if (/<html\b/i.test(t)) { seen.htmlDoc = true; if (/<html[^>]*\blang=/i.test(t)) seen.lang = true; }
    if (/name=["']viewport["']|viewport\s*[:=]|export const viewport/i.test(t)) seen.viewport = true;
    if (/name=["']description["']|description\s*:/i.test(t)) seen.description = true;
    if (/rel=["']canonical["']|canonical\s*:/i.test(t)) seen.canonical = true;

    for (const m of t.matchAll(/<img\b[^>]*>/gi)) {
      const tag = m[0];
      if (!/\balt\s*=/.test(tag)) add('error', f, lineOf(t, m.index), 'img-alt', '<img> without alt.');
      if (!/\bwidth\s*=/.test(tag) || !/\bheight\s*=/.test(tag)) add('warn', f, lineOf(t, m.index), 'img-dimensions', '<img> missing width/height (CLS risk).');
    }

    for (const m of t.matchAll(/class(Name)?=["'`][^"'`]*\banimate-(ping|pulse)\b[^"'`]*["'`]/g)) {
      const cls = m[0];
      // skeleton loaders legitimately use animate-pulse
      if (m[2] === 'pulse' && /skeleton|bg-(muted|gray|zinc|neutral|slate)|h-\d|w-\d/.test(cls)) continue;
      add('warn', f, lineOf(t, m.index), 'no-blink-status', 'Pulsing/pinging element. No blinking status dots.');
    }

    for (const m of t.matchAll(/<(span|div|p)\b[^>]*class(Name)?=["'`]([^"'`]*)["'`]/g)) {
      const c = m[3];
      if (/\brounded-(full|xl|2xl|lg|md)\b/.test(c) && /\bbg-/.test(c) && /\btext-(xs|\[1[0-2]px\])\b/.test(c) && /\bp[xy]?-/.test(c)) add('warn', f, lineOf(t, m.index), 'ribbon-not-pill', 'Looks like a pill badge. Use a ribbon label (square, notched).');
    }

    for (const m of t.matchAll(/<(span|p|div|h[56])\b[^>]*class(Name)?=["'`][^"'`]*\b(uppercase|eyebrow|kicker|overline|tracking-widest)\b[^"'`]*["'`][^>]*>[^<]{1,40}<\/\1>\s*<h[1-3]\b/g)) add('warn', f, lineOf(t, m.index), 'no-eyebrow', 'Small label stacked above a heading. Use just the heading.');

    for (const m of t.matchAll(/<(div|span|li)\b(?![^>]*\brole=)[^>]*\bonClick=/g)) add('warn', f, lineOf(t, m.index), 'clickable-semantics', `onClick on <${m[1]}>. Use <button>/<a> (keyboard + cursor).`);
  }

  if (isStyle(f)) {
    for (const m of t.matchAll(/outline\s*:\s*(none|0)\b|\boutline-none\b/g)) outlineHits.push({ f, line: lineOf(t, m.index) });
    for (const m of t.matchAll(/(?<![\w-])100vh\b/g)) {
      const lineText = t.split('\n')[lineOf(t, m.index) - 1];
      if (!/dvh|svh|lvh/.test(lineText)) add('warn', f, lineOf(t, m.index), 'use-dvh', '100vh breaks on mobile. Use 100dvh/100svh (keep 100vh only as a fallback).');
    }
    for (const m of t.matchAll(/\bh-screen\b|\bmin-h-screen\b/g)) add('info', f, lineOf(t, m.index), 'use-dvh', 'h-screen: consider h-dvh / min-h-svh.');
  }
}

// ---------- project-wide checks ----------
const hasFocusVisible = /focus-visible/.test(allStyle);
if (!hasFocusVisible) for (const h of outlineHits) add('warn', h.f, h.line, 'focus-visible', 'Outline removed and no :focus-visible style exists anywhere in the project.');

const hasPointer = /cursor\s*:\s*pointer/.test(allStyle) || /\bcursor-pointer\b/.test(allStyle);
if (!hasPointer) add('error', null, 0, 'cursor-pointer', 'No cursor:pointer rule found. Add a base rule for a, button, [role=button], summary, label[for], select.');
else if (!/button[^{]*\{[^}]*cursor\s*:\s*pointer|button\s*,|\[role=["']?button/.test(allStyle)) add('warn', null, 0, 'cursor-pointer', 'cursor:pointer exists but no global rule for button/[role=button] detected.');

if (!/prefers-reduced-motion|useReducedMotion|motion-reduce|motion-safe/.test(allStyle + allCode)) add('warn', null, 0, 'reduced-motion', 'No prefers-reduced-motion handling found.');
if (seen.htmlDoc && !seen.lang) add('error', null, 0, 'seo-lang', '<html> without lang attribute.');
if (!seen.viewport) add(mode === 'site' ? 'error' : 'warn', null, 0, 'seo-viewport', 'No viewport meta found.');

if (mode === 'site') {
  if (!/@keyframes|transition|animate-|motion\.|whileInView|gsap/.test(allStyle + allCode)) add('warn', null, 0, 'animations', 'No animations detected. Every site should have purposeful motion.');
  if (!seen.footer) add('warn', null, 0, 'footer', 'No <footer> found.');
  if (!seen.description) add('error', null, 0, 'seo-description', 'No meta description found.');
  if (!seen.canonical) add('warn', null, 0, 'seo-canonical', 'No canonical URL found.');
}

// ---------- output ----------
const order = { error: 0, warn: 1, info: 2 };
findings.sort((a, b) => order[a.level] - order[b.level] || a.file.localeCompare(b.file) || a.line - b.line);
const count = (l) => findings.filter((x) => x.level === l).length;

if (asJson) console.log(JSON.stringify({ root, mode, config: configPath ?? null, scanned: files.length, findings }, null, 2));
else {
  console.log(`site-lint: ${files.length} files, mode=${mode}${configPath ? `, config=${relative(process.cwd(), configPath) || configPath}` : ''}\n`);
  for (const x of findings) console.log(`${x.level.toUpperCase().padEnd(5)} [${x.rule}] ${x.file}${x.line ? ':' + x.line : ''}  ${x.msg}`);
  console.log(`\n${count('error')} errors, ${count('warn')} warnings, ${count('info')} info`);
}
process.exit(count('error') > 0 ? 1 : 0);
