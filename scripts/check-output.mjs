import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import path from 'node:path';

for (const lang of ['', 'en/']) {
  for (const file of ['index.html', 'about/index.html', 'search/index.html', 'archives/index.html', 'tags/index.html', 'index.xml', 'index.json', 'sitemap.xml', 'llms.txt']) {
    await access(`public/${lang}${file}`);
  }
  const html = await readFile(`public/${lang}about/index.html`, 'utf8');
  assert(html.includes('https://blacklensama.github.io/'), 'Production baseURL is missing');
  assert(html.includes('giscus'), 'Giscus is missing');
  assert(html.includes('math-rendering'), 'Math rendering is missing');
  assert(html.includes('class=mermaid') || html.includes('class="mermaid"'), 'Mermaid block is missing');
  assert(!html.includes('noindex'), 'Production pages must be indexable');
  const index = await readFile(`public/${lang}index.json`, 'utf8');
  assert(!index.includes('qa-fixture') && !index.includes('needlefulltext2026'), 'QA content leaked into production');
}
async function checkTree(dir) {
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const itemPath = path.join(dir, item.name);
    assert(!/^(private|notes|drafts|qa-fixture)$/.test(item.name), `Private path in public output: ${itemPath}`);
    if (item.isDirectory()) await checkTree(itemPath);
  }
}
await checkTree('public');
const robots = await readFile('public/robots.txt', 'utf8');
assert(robots.includes('Allow: /') && !robots.includes('Disallow: /'));
console.log('Production output verified: bilingual routes, SEO, comments, math, Mermaid and no QA content.');
