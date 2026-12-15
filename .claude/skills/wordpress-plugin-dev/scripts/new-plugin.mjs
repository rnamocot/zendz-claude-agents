#!/usr/bin/env node
// Scaffold a WordPress plugin from the starter template. Zero dependencies.
//
// node new-plugin.mjs --name "WebTarsier CF7 Leads" --slug webtarsier-cf7-leads \
//   --namespace "WebTarsier\\CF7Leads" --prefix wtcf7l [--out ./webtarsier-cf7-leads]
//   [--vendor webtarsier] [--vendor-ns WebTarsier] [--author "WebTarsier"] [--author-uri https://webtarsier.com]
//   [--uri https://webtarsier.com/plugins/webtarsier-cf7-leads/] [--description "..."]
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const templateDir = resolve(here, '..', 'template');

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  if (i !== -1 && args[i + 1] && !args[i + 1].startsWith('--')) return args[i + 1];
  const eq = args.find((a) => a.startsWith(`--${name}=`));
  return eq ? eq.slice(name.length + 3) : fallback;
};

const name = opt('name');
if (!name || args.includes('--help')) {
  console.log('Usage: node new-plugin.mjs --name "Plugin Name" [--slug plugin-slug] [--namespace "Vendor\\\\Plugin"] [--prefix pfx] [--out dir]');
  process.exit(name ? 0 : 1);
}

const slug = opt('slug', name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
const vendor = opt('vendor', 'webtarsier');
const vendorNs = opt('vendor-ns', vendor === 'webtarsier' ? 'WebTarsier' : null);
const studly = (s) => s.replace(/[^a-zA-Z0-9]+/g, ' ').trim().split(' ').map((w) => w[0].toUpperCase() + w.slice(1)).join('');
const namespace = opt('namespace', `${vendorNs ?? studly(vendor)}\\${studly(slug.replace(new RegExp(`^${vendor}-`), ''))}`).replace(/\\\\/g, '\\');
const initials = slug.split('-').map((w) => w[0]).join('').toLowerCase();
const prefix = opt('prefix', (initials.length >= 3 ? initials : slug.replace(/-/g, '_')).replace(/^[^a-z]+/, '').slice(0, 20));
const out = resolve(opt('out', `./${slug}`));

// Validate
const errors = [];
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.push(`slug "${slug}" must be lowercase letters, numbers and hyphens`);
if (!/^[A-Z][A-Za-z0-9]*(\\[A-Z][A-Za-z0-9]*)*$/.test(namespace)) errors.push(`namespace "${namespace}" must look like Vendor\\Plugin (StudlyCaps segments)`);
if (!/^[a-z][a-z0-9_]{2,19}$/.test(prefix)) errors.push(`prefix "${prefix}" must be 3 to 20 chars: lowercase letters, numbers, underscores, starting with a letter`);
if (['wp', 'wc', 'wordpress', 'woocommerce', 'cf7', 'wpcf7'].includes(prefix)) errors.push(`prefix "${prefix}" is reserved by another project; pick a unique one`);
if (existsSync(out) && readdirSync(out).length) errors.push(`output folder ${out} exists and is not empty`);
if (errors.length) { console.error('new-plugin: ' + errors.join('\n new-plugin: ')); process.exit(1); }

const tokens = {
  __PLUGIN_NAME__: name,
  __PLUGIN_SLUG__: slug,
  __PLUGIN_URI__: opt('uri', `https://webtarsier.com/plugins/${slug}/`),
  __DESCRIPTION__: opt('description', `${name} for WordPress.`),
  __AUTHOR_URI__: opt('author-uri', 'https://webtarsier.com'),
  __AUTHOR__: opt('author', 'WebTarsier'),
  __VENDOR__: vendor,
  __NAMESPACE_JSON__: namespace.replace(/\\/g, '\\\\'),
  __NAMESPACE__: namespace,
  __PREFIX_UPPER__: prefix.toUpperCase(),
  __PREFIX__: prefix,
};
// Longest tokens first so no token is replaced inside another.
const ordered = Object.keys(tokens).sort((a, b) => b.length - a.length);
const fill = (text) => ordered.reduce((t, k) => t.split(k).join(tokens[k]), text);

let count = 0;
(function copy(src, dest) {
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src)) {
    const from = join(src, entry);
    const to = join(dest, fill(entry));
    if (statSync(from).isDirectory()) copy(from, to);
    else { writeFileSync(to, fill(readFileSync(from, 'utf8'))); count++; }
  }
})(templateDir, out);

const leftovers = [];
(function scan(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) scan(p);
    else if (/__[A-Z_]+__/.test(readFileSync(p, 'utf8').replace(/__(FILE|DIR|NAMESPACE|CLASS|FUNCTION|LINE|METHOD)__/g, ''))) leftovers.push(relative(out, p));
  }
})(out);

console.log(`Created ${name} (${count} files) in ${out}
  slug:      ${slug}
  namespace: ${namespace}
  prefix:    ${prefix} / ${prefix.toUpperCase()}_
${leftovers.length ? `  WARNING unreplaced tokens in: ${leftovers.join(', ')}\n` : ''}
Next:
  cd ${relative(process.cwd(), out) || '.'}
  git init
  composer install
  npm install
  npx wp-env start          # http://localhost:8888 (admin / password)
  npm run test:php
Then set the Freemius IDs in src/Support/freemius.php and fill the [TODO] items in readme.txt.`);
