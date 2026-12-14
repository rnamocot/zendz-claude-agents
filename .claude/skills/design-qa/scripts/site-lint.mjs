#!/usr/bin/env node
// House-rules linter for websites. Zero dependencies.
// Usage: node site-lint.mjs [dir=.] [--json]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const root = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : '.';
const asJson = process.argv.includes('--json');
const EXT = new Set(['.html', '.htm', '.jsx', '.tsx', '.js', '.ts', '.vue', '.svelte', '.astro', '.php', '.blade.php', '.css', '.scss', '.md', '.mdx', '.json', '.njk', '.liquid', '.hbs']);
const SKIP = new Set(['node_modules', '.git', '.next', 'dist', 'build', 'out', '.nuxt', '.svelte-kit', '.astro', 'vendor', 'coverage', '.vercel', '.turbo', '.claude', 'public']);

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) walk(p);
    else if (EXT.has(extname(name)) && s.size < 1_000_000 && !/\.min\.|lock|\.d\.ts$/.test(name)) files.push(p);
  }
})(root);

const findings = [];
const add = (level, file, line, rule, msg) => findings.push({ level, file: relative(root, file) || file, line, rule, msg });
const lineOf = (text, idx) => text.slice(0, idx).split('\n').length;
const isMarkup = (f) => /\.(html?|jsx|tsx|vue|svelte|astro|php|njk|liquid|hbs|mdx?)$/.test(f);
const isStyle = (f) => /\.(s?css|vue|svelte|astro|html?|jsx|tsx)$/.test(f);

let allCss = '';
let sawHtmlDoc = false, sawViewport = false, sawDescription = false, sawCanonical = false, sawLang = false, sawFooter = false;

for (const f of files) {
  const t = readFileSync(f, 'utf8');
  if (isStyle(f)) allCss += t + '\n';

  // 1. Em dashes in content
  for (const m of t.matchAll(/—|&mdash;|&#8212;|\\u2014/g)) add('error', f, lineOf(t, m.index), 'no-em-dash', 'Em dash found. Use a comma, colon, period or parentheses.');

  // 2. Hardcoded copyright year
  for (const m of t.matchAll(/(©|&copy;|copyright)\s*(\d{4})(?!\s*[-–]\s*\{)/gi)) {
    const near = t.slice(m.index, m.index + 120);
    if (!/getFullYear|date\(|now\(|year\}|Year\b/.test(near)) add('error', f, lineOf(t, m.index), 'footer-year', `Hardcoded year ${m[2]}. Generate it (new Date().getFullYear()).`);
  }

  if (isMarkup(f)) {
    if (/<footer\b|<Footer\b/.test(t)) sawFooter = true;
    if (/<html\b/i.test(t)) { sawHtmlDoc = true; if (/<html[^>]*\blang=/i.test(t)) sawLang = true; }
    if (/name=["']viewport["']|viewport\s*[:=]/i.test(t)) sawViewport = true;
    if (/name=["']description["']|description\s*:/i.test(t)) sawDescription = true;
    if (/rel=["']canonical["']|canonical\s*:/i.test(t)) sawCanonical = true;

    // 3. Images
    for (const m of t.matchAll(/<img\b[^>]*>/gi)) {
      const tag = m[0];
      if (!/\balt\s*=/.test(tag)) add('error', f, lineOf(t, m.index), 'img-alt', '<img> without alt.');
      if (!/\bwidth\s*=/.test(tag) || !/\bheight\s*=/.test(tag)) add('warn', f, lineOf(t, m.index), 'img-dimensions', '<img> missing width/height (CLS risk).');
    }

    // 4. Blinking/pulsing status dot
    for (const m of t.matchAll(/class(Name)?=["'`][^"'`]*\banimate-(ping|pulse)\b[^"'`]*["'`]/g)) add('warn', f, lineOf(t, m.index), 'no-blink-status', 'Pulsing/pinging element. No blinking status dots.');

    // 5. Pill badges (tailwind heuristic): rounded-full + bg + small text on a span/div
    for (const m of t.matchAll(/<(span|div|p)\b[^>]*class(Name)?=["'`]([^"'`]*)["'`]/g)) {
      const c = m[3];
      if (/\brounded-(full|xl|2xl|lg|md)\b/.test(c) && /\bbg-/.test(c) && /\btext-(xs|\[1[0-2]px\])\b/.test(c) && /\bp[xy]?-/.test(c)) add('warn', f, lineOf(t, m.index), 'ribbon-not-pill', 'Looks like a pill badge. Use a ribbon label (square, notched).');
    }

    // 6. Eyebrow / sub-heading stacked right above a heading
    for (const m of t.matchAll(/<(span|p|div|h[56])\b[^>]*class(Name)?=["'`][^"'`]*\b(uppercase|eyebrow|kicker|overline|tracking-widest)\b[^"'`]*["'`][^>]*>[^<]{1,40}<\/\1>\s*<h[1-3]\b/g)) add('warn', f, lineOf(t, m.index), 'no-eyebrow', 'Small label stacked above a heading. Use just the heading.');

    // 7. onClick on non-interactive elements without role
    for (const m of t.matchAll(/<(div|span|li)\b(?![^>]*\brole=)[^>]*\bonClick=/g)) add('warn', f, lineOf(t, m.index), 'clickable-semantics', `onClick on <${m[1]}>. Use <button>/<a> (keyboard + cursor).`);
  }

  if (isStyle(f)) {
    for (const m of t.matchAll(/outline\s*:\s*(none|0)\b/g)) {
      if (!/focus-visible/.test(t)) add('warn', f, lineOf(t, m.index), 'focus-visible', 'outline removed with no :focus-visible style in file.');
    }
    for (const m of t.matchAll(/(?<![\w-])100vh\b(?!.*dvh)/g)) add('warn', f, lineOf(t, m.index), 'use-dvh', '100vh breaks on mobile. Use 100dvh/100svh (keep 100vh only as fallback).');
    for (const m of t.matchAll(/\bh-screen\b|\bmin-h-screen\b/g)) add('info', f, lineOf(t, m.index), 'use-dvh', 'h-screen: consider h-dvh / min-h-svh.');
  }
}

// Global checks
const hasPointer = /cursor\s*:\s*pointer/.test(allCss) || /\bcursor-pointer\b/.test(allCss);
if (!hasPointer) add('error', root, 0, 'cursor-pointer', 'No cursor:pointer rule found. Add a base rule for a, button, [role=button], summary, label[for], select.');
else if (!/button[^{]*\{[^}]*cursor\s*:\s*pointer|button\s*,|\[role=["']?button/.test(allCss)) add('warn', root, 0, 'cursor-pointer', 'cursor:pointer exists but no global rule for button/[role=button] detected.');
if (!/prefers-reduced-motion|useReducedMotion|motion-reduce/.test(allCss)) add('warn', root, 0, 'reduced-motion', 'No prefers-reduced-motion handling found.');
if (!/@keyframes|transition|animate-|motion\.|whileInView|gsap/.test(allCss)) add('warn', root, 0, 'animations', 'No animations detected. Every site should have purposeful motion.');
if (!sawFooter) add('warn', root, 0, 'footer', 'No <footer> found.');
if (sawHtmlDoc && !sawLang) add('error', root, 0, 'seo-lang', '<html> without lang attribute.');
if (!sawViewport) add('error', root, 0, 'seo-viewport', 'No viewport meta found.');
if (!sawDescription) add('error', root, 0, 'seo-description', 'No meta description found.');
if (!sawCanonical) add('warn', root, 0, 'seo-canonical', 'No canonical URL found.');

const order = { error: 0, warn: 1, info: 2 };
findings.sort((a, b) => order[a.level] - order[b.level] || a.file.localeCompare(b.file) || a.line - b.line);

if (asJson) console.log(JSON.stringify({ scanned: files.length, findings }, null, 2));
else {
  console.log(`site-lint: scanned ${files.length} files in ${root}\n`);
  for (const x of findings) console.log(`${x.level.toUpperCase().padEnd(5)} [${x.rule}] ${x.file}${x.line ? ':' + x.line : ''}  ${x.msg}`);
  const c = (l) => findings.filter((x) => x.level === l).length;
  console.log(`\n${c('error')} errors, ${c('warn')} warnings, ${c('info')} info`);
}
process.exit(findings.some((x) => x.level === 'error') ? 1 : 0);
