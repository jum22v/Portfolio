import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { projects } from './projects.mjs';

const dist = new URL('./docs/', import.meta.url);
const paths = ['index.html', '404.html', ...projects.map(({ slug }) => `projects/${slug}.html`)];
const texts = new Map(await Promise.all(paths.map(async path => [
  path, await readFile(new URL(path, dist), 'utf8'),
])));

for (const [path, html] of texts) {
  assert.equal((html.match(/<h1>/g) || []).length, 1, path);
  assert.match(html, /<main id="main">/);
  assert.match(html, /<title>[^<]+<\/title>/, path);
  assert.match(html, /<meta name="description" content="[^"]+">/, path);
  const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), match => match[1]);
  assert.equal(new Set(ids).size, ids.length, path);
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = new URL(href, new URL(path, dist));
    if (target.protocol !== 'file:') continue;
    const anchor = target.hash.slice(1);
    target.hash = '';
    await access(target);
    if (anchor) assert.ok((await readFile(target, 'utf8')).includes(`id="${anchor}"`), href);
  }
}

const home = texts.get('index.html');
assert.equal((home.match(/class="plot-mark"/g) || []).length, 21);
for (const entry of projects) assert.ok(home.includes(`projects/${entry.slug}.html`));
for (const section of ['work', 'experience', 'about', 'contact']) assert.ok(home.includes(`id="${section}"`), section);
assert.ok(home.includes('Juan_Morales_Resume.pdf'), 'resume link');
assert.ok(home.includes('https://github.com/jum22v'), 'GitHub link');

// Files that are referenced by absolute URLs (social image, sitemap) or by CSS.
for (const file of ['og-image.png', 'sitemap.xml', 'Juan_Morales_Resume.pdf', 'fonts/inter-latin-wght-normal.woff2', 'fonts/ibm-plex-mono-latin-400-normal.woff2', 'fonts/ibm-plex-mono-latin-500-normal.woff2', 'fonts/ibm-plex-mono-latin-600-normal.woff2']) {
  await access(new URL(file, dist));
}
const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8');
for (const entry of projects) assert.ok(sitemap.includes(`projects/${entry.slug}.html`), entry.slug);

console.log(`Verified ${paths.length} HTML pages, internal paths and fragments, 21 plotted port marks, and required assets.`);
