// Usage: npm run new post "My title"
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const DIR = { post: 'posts' };
const [kind, ...words] = process.argv.slice(2);
const title = words.join(' ').trim();
const slug = title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!DIR[kind] || !slug) { console.error('Usage: npm run new post "Title"'); process.exit(1); }
const file = `src/content/${DIR[kind]}/${slug}.md`;
if (existsSync(file)) { console.error(`${file} already exists. Nothing was changed.`); process.exit(1); }
const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const text = readFileSync(`templates/${kind}.md`, 'utf8').replace('title: TITLE', () => `title: ${JSON.stringify(title)}`).replaceAll('DATE', date);
writeFileSync(file, text);
console.log(`Created ${file}`);
