'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { pages, fileOf, urlOf, shareKey } = require('../scripts/build-seo');

const ROOT = path.join(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const htmlFiles = () => {
  const out = [];
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    if (['node_modules', '.git', 'docs', 'tests', 'scripts', 'seo'].includes(e.name)) return;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) out.push(path.relative(ROOT, p).replace(/\\/g, '/'));
  });
  walk(ROOT);
  return out;
};
const ldOf = (html) => JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1])['@graph'];
/** Visible text only: no styles, scripts or tags. */
const textOf = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
const exists = (urlPath) => {
  const p = urlPath.replace(/^\//, '').replace(/\/$/, '');
  if (p === '') return 'index.html';
  for (const c of [p, p + '.html', p + '/index.html']) if (fs.existsSync(path.join(ROOT, c)) && fs.statSync(path.join(ROOT, c)).isFile()) return c;
  return null;
};

test('generated pages, sitemap and robots.txt are up to date (run: node scripts/build-seo.js)', () => {
  execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'build-seo.js'), '--check'], { stdio: 'pipe' });
});

test('every page has a unique title and description, one h1, canonical, share image and matching JSON-LD', () => {
  const titles = new Set(), descs = new Set();
  for (const p of pages) {
    const file = fileOf(p), html = read(file);
    assert.ok(p.title.length <= 70, file + ' title too long: ' + p.title.length);
    assert.ok(p.description.length >= 70 && p.description.length <= 160, file + ' description length ' + p.description.length);
    assert.ok(!titles.has(p.title) && !descs.has(p.description), 'duplicate title/description on ' + file);
    titles.add(p.title); descs.add(p.description);
    assert.equal((html.match(/<h1>/g) || []).length, 1, file + ' h1 count');
    assert.ok(html.includes(`<link rel="canonical" href="${urlOf(p)}">`), file + ' canonical');
    assert.ok(fs.existsSync(path.join(ROOT, 'assets', 'og', shareKey(p) + '.png')), file + ' share image (node scripts/share-images.js)');
    const graph = ldOf(html);
    const types = graph.map((x) => x['@type']);
    for (const t of ['Organization', 'WebPage']) assert.ok(types.includes(t), file + ' missing ' + t);
    if (!p.home) assert.ok(types.includes('BreadcrumbList'), file + ' missing BreadcrumbList');
    const faq = graph.find((x) => x['@type'] === 'FAQPage');
    assert.equal(faq ? faq.mainEntity.length : 0, (html.match(/<details><summary>/g) || []).length, file + ' FAQ schema must match visible FAQ');
    assert.ok(!/aggregateRating|"Review"/.test(html), file + ' must not contain review or rating markup');
  }
});

test('structured data covers both apps and each city', () => {
  assert.equal(ldOf(read('index.html')).filter((x) => x['@type'] === 'SoftwareApplication').length, 2);
  for (const f of ['bengaluru.html', 'coimbatore/index.html']) {
    const biz = ldOf(read(f)).find((x) => x['@type'] === 'LocalBusiness');
    assert.ok(biz && biz.name && biz.address.addressLocality, f + ' LocalBusiness');
  }
});

test('translated pages link each other with hreflang and are marked as drafts', () => {
  for (const [en, ta, kn] of [['index.html', 'ta/index.html', 'kn/index.html'], ['how-it-works.html', 'ta/how-it-works.html', 'kn/how-it-works.html'], ['faq.html', 'ta/faq.html', 'kn/faq.html']]) {
    for (const f of [en, ta, kn]) for (const lang of ['en', 'ta', 'kn', 'x-default']) assert.ok(read(f).includes('hreflang="' + lang + '" href="https://sevago.co.in'), f + ' hreflang ' + lang);
    for (const f of [ta, kn]) assert.match(read(f), /class="draft">[^<]*needs native review/);
  }
});

test('sitemap lists every page and robots.txt points to it', () => {
  const sm = read('sitemap.xml');
  for (const p of pages) assert.ok(sm.includes(`<loc>${urlOf(p)}</loc>`), 'missing in sitemap: ' + urlOf(p));
  for (const m of sm.matchAll(/<loc>https:\/\/sevago\.co\.in([^<]*)<\/loc>/g)) assert.ok(exists(m[1]), 'sitemap URL with no file: ' + m[1]);
  const robots = read('robots.txt');
  assert.match(robots, /Sitemap: https:\/\/sevago\.co\.in\/sitemap\.xml/);
  assert.match(robots, /Disallow: \/admin\//);
  assert.match(robots, /Disallow: \/api\//);
});

test('internal links, images and #anchors resolve on every page', () => {
  const bad = [];
  for (const f of htmlFiles()) {
    const html = read(f);
    for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
      const href = m[1].replace(/&amp;/g, '&');
      if (/^(https?:|mailto:|tel:|javascript:)/.test(href)) continue;
      if (href === '#' || href === '') { if (!/id="appStoreBtn"/.test(m[0])) bad.push(f + ': empty link ' + href); continue; }
      const [p, hash] = href.split('#');
      const target = p === '' ? f : exists(p.startsWith('/') ? p : path.posix.join(path.posix.dirname(f), p));
      if (!target) { bad.push(f + ' -> ' + href); continue; }
      if (hash && !read(target).includes('id="' + hash + '"')) bad.push(f + ' -> ' + href + ' (anchor missing)');
    }
    const assets = [...html.matchAll(/(?:src|href)="(\/(?:assets|css|js)\/[^"]+|\/favicon\.png)"/g)].map((m) => m[1]);
    for (const m of html.matchAll(/srcset="([^"]+)"/g)) assets.push(...m[1].split(',').map((s) => s.trim().split(' ')[0]));
    for (const a of assets) if (a.startsWith('/') && !fs.existsSync(path.join(ROOT, a))) bad.push(f + ' -> ' + a);
  }
  assert.deepEqual([...new Set(bad)], []);
});

test('old URLs redirect to pages that exist', () => {
  for (const r of JSON.parse(read('vercel.json')).redirects) {
    const [p, hash] = r.destination.split('#');
    assert.ok(exists(p), r.source + ' -> ' + r.destination);
    if (hash) assert.ok(read(exists(p)).includes('id="' + hash + '"'), r.destination + ' anchor');
    assert.ok(!exists(r.source), r.source + ' would hide a real page');
  }
});

test('every Google Play link on the site points to one of the two live SevaGo apps', () => {
  const ok = new Set(['com.sevago.app', 'in.sevago.partner']);
  const bad = [];
  for (const f of htmlFiles().concat(['js/download.js', 'seo/site.json'])) {
    const text = read(f);
    for (const m of text.matchAll(/play\.google\.com\/store\/apps\/details\?id=([A-Za-z0-9._]+)/g)) if (!ok.has(m[1])) bad.push(f + ' ' + m[1]);
    assert.ok(!/initio/.test(text), f + ' still references the dead com.app.initio.sevago listing');
  }
  assert.deepEqual(bad, []);
});

test('pages carry the trust line and no claims SevaGo cannot back', () => {
  assert.ok(read('index.html').includes('AI helps you describe your task. It never sets your price.'));
  const banned = [/guarantee/i, /\bbest\b/i, /#1\b/, /instant(ly)?\b/i, /\d+\s*(\+|plus)?\s*partners/i, /within \d+ minutes/i,
    /in minutes/i, /\bKYC\b/i, /verified Partner/i, /thousands/i, /\bbid(s|ding)?\b/i, /compare offers/i, /₹\s?(?!4,000)\d/];
  for (const p of pages) {
    const text = textOf(read(fileOf(p)));
    for (const re of banned) assert.ok(!re.test(text), fileOf(p) + ' contains ' + re);
  }
});

test('nothing loads from another site and every image has alt text and a size', () => {
  for (const p of pages) {
    const file = fileOf(p), html = read(file);
    assert.ok(!/<(script|img|iframe)\b[^>]*\bsrc="(https?:)?\/\//.test(html), file + ' third-party script or image');
    assert.ok(!/fonts\.(googleapis|gstatic)/.test(html), file + ' third-party font');
    for (const m of html.matchAll(/<img\b[^>]*>/g)) assert.match(m[0], /(?=.*\balt=")(?=.*\bwidth=")(?=.*\bheight=")/, file + ' ' + m[0]);
    assert.ok(!/<img\b[^>]*src="\/assets\/screens\/(?![^>]*loading="lazy")/.test(html), file + ' screenshot not lazy');
  }
});
