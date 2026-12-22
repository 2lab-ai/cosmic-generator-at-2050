// Smoke-test the HTML and files a crawler receives after `pnpm build`.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const site = 'https://cosmic-generator-at-2050.vercel.app/';
const html = readFileSync('out/index.html', 'utf8');
const head = html.split('</head>')[0];
const meta = Object.fromEntries(Array.from(
  head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g),
  ([, name, content]) => [name, content],
));

test('only the Korean essay is canonical, including when visited from a preview', () => {
  const canonical = [...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  assert.deepEqual(canonical.map(m => m[1]), [site]);
  assert.equal(meta['og:url'], site);
  assert.equal(meta['og:locale'], 'ko_KR');
  assert.match(meta.description, /시나리오/);
  assert.doesNotMatch(head, /hreflang|noindex/i);
  const missing = readFileSync('out/404.html', 'utf8');
  assert.match(missing, /noindex/);
  assert.doesNotMatch(missing, /rel="canonical"|property="og:type"|application\/ld\+json/);
});

test('article data matches the rendered byline, dates and linked HAL papers', () => {
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)];
  assert.equal(scripts.length, 1);
  const article = JSON.parse(scripts[0][1]);
  assert.equal(article['@type'], 'Article');
  assert.equal(article.url, site);
  assert.equal(article.inLanguage, 'ko');
  assert.equal(article.author.name, 'Jihyuk Im');
  assert.ok(html.includes(article.headline));
  assert.ok(html.includes(article.creditText));
  assert.ok(html.includes(article.abstract['@value']));
  assert.equal(article.abstract['@language'], 'en');
  assert.equal(article.image, meta['og:image']);
  assert.equal(article.description, meta.description);
  const dates = [...html.matchAll(/<time datetime="([^"]+)"/gi)].map(m => m[1]);
  assert.deepEqual(dates.slice(0, 2), [article.datePublished, article.dateModified]);
  assert.equal(article.datePublished, meta['article:published_time']);
  assert.equal(article.dateModified, meta['article:modified_time']);
  assert.equal(article.citation.length, 6);
  for (const paper of article.citation) assert.ok(html.includes(`href="${paper.url}"`));
});

test('the English summary can be opened before React loads', () => {
  const dialog = html.match(/<dialog [^>]*lang="en"[^>]*>/)?.[0];
  const target = dialog?.match(/id="([^"]+)"/)?.[1];
  assert.ok(target);
  const trigger = html.match(/<button [^>]*command="show-modal"[^>]*>/)?.[0];
  assert.ok(trigger?.includes(`commandfor="${target}"`));
});

test('both social previews point to the exported 1200 × 630 PNG', () => {
  assert.equal(meta['twitter:card'], 'summary_large_image');
  assert.equal(meta['twitter:image'], meta['og:image']);
  assert.ok(meta['og:image:alt']);
  assert.ok(meta['og:image'].startsWith(site));
  const png = readFileSync('out' + new URL(meta['og:image']).pathname);
  assert.equal(png.toString('ascii', 1, 4), 'PNG');
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
});

test('robots points to a sitemap containing only the essay and its actual revision date', () => {
  const robots = readFileSync('out/robots.txt', 'utf8');
  assert.ok(robots.includes(`Sitemap: ${site}sitemap.xml`));
  const sitemap = readFileSync('out/sitemap.xml', 'utf8');
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]), [site]);
  assert.ok(sitemap.includes(`<lastmod>${meta['article:modified_time']}</lastmod>`));
});
