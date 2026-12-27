// Run after "npm run build". Finds broken internal links, and text that must never be public.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';
const walk = (d) => (existsSync(d) ? readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; }) : []);
const problems = [];

// 1. Links
const pages = new Map(walk('dist').filter((f) => f.endsWith('.html')).map((f) => [f.replaceAll('\\', '/'), readFileSync(f, 'utf8')]));
if (!pages.size) { console.error('No build found. Run "npm run build" first.'); process.exit(1); }
let links = 0;
for (const [file, html] of pages) {
  for (const [, raw] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(raw)) continue;
    links++;
    const [path, hash] = raw.split('#');
    let target = path ? posix.join(path.startsWith('/') ? 'dist' : posix.dirname(file), path) : file;
    if (target.endsWith('/') || target === 'dist') target = posix.join(target, 'index.html');
    if (!existsSync(target)) problems.push(`Broken link: ${file} -> ${raw}`);
    else if (hash && !pages.get(target)?.includes(`id="${decodeURIComponent(hash)}"`)) problems.push(`Missing section: ${file} -> ${raw}`);
  }
}

// 2. Content safety. Put employer, client and colleague names in .private-words, one per line (never committed).
const words = existsSync('.private-words') ? readFileSync('.private-words', 'utf8').split(/\r?\n/).map((w) => w.trim().toLowerCase()).filter(Boolean) : [];
const email = (readFileSync('src/site.config.ts', 'utf8').match(/email: '([^']*)'/)?.[1] ?? '').toLowerCase();
const RULES = [
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/g],
  ['access key or token', /\b(AKIA[0-9A-Z]{16}|gh[pousr]_\w{30,}|github_pat_\w{30,}|xox[abprs]-[\w-]{10,}|eyJ[\w-]{10,}\.eyJ[\w-]{10,})/g],
  ['IP address', /\b(?!127\.0\.0\.1\b|192\.0\.2\.|198\.51\.100\.|203\.0\.113\.)(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b(?!\.\d)/g],
  ['internal hostname', /\b[\w-]+\.(?:internal|corp|intranet|lan)\b/gi],
];
const sources = ['src', 'public', 'templates', 'scripts', '.github'].flatMap(walk).concat('README.md', 'UPDATING.md', 'package.json').filter((f) => existsSync(f) && /\.(md|mdx|astro|ts|mjs|js|json|css|svg|yml|txt)$/.test(f));
for (const file of sources) {
  const text = readFileSync(file, 'utf8'), low = text.toLowerCase();
  if (!file.endsWith('check.mjs')) for (const [name, re] of RULES) for (const m of text.matchAll(re)) problems.push(`Possible ${name}: ${file}, line ${text.slice(0, m.index).split('\n').length}`);
  for (const m of low.matchAll(/[\w.+-]+@[\w-]+\.[a-z]{2,}/g)) if (m[0] !== email && !m[0].endsWith('@example.com')) problems.push(`Email address: ${file}`);
  if (/content[\\/]/.test(file) && /REPLACE:|\bTITLE\b/.test(text)) problems.push(`Unfinished template text (REPLACE or TITLE): ${file}`);
  if (words.some((w) => low.includes(w))) problems.push(`Private word: ${file}`);
}

console.log(`Checked ${pages.size} pages, ${links} internal links and ${sources.length} source files. Private word list: ${words.length ? `${words.length} words` : 'not set up'}.`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('No problems found.');
