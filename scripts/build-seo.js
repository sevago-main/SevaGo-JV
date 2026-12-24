'use strict';
/**
 * Builds the public site as static HTML, so nothing needs client-side rendering:
 * every page in seo/content/, plus 404.html, sitemap.xml and robots.txt.
 * privacy.html and terms.html are legal pages kept by hand and are never touched.
 *
 *   node scripts/build-seo.js          write files
 *   node scripts/build-seo.js --check  exit 1 if committed files differ (used by npm test)
 *
 * Share images are made separately: node scripts/share-images.js
 */
const fs = require('fs');
const path = require('path');
const site = require('../seo/site.json');
const en = require('../seo/content/en');
const cbe = require('../seo/content/coimbatore');
const ta = require('../seo/content/ta');
const kn = require('../seo/content/kn');

const ROOT = path.join(__dirname, '..');
const O = site.origin;
const lf = (s) => s.split('\r\n').join('\n');
const CSS = lf(fs.readFileSync(path.join(ROOT, 'seo', 'site.css'), 'utf8'))
  .split('\n').map((l) => l.trim()).filter(Boolean).join('\n');

const pages = [
  ...en.pages.map((p) => ({ ...p, ui: en.ui })),
  ...cbe.pages.map((p) => ({ ...p, ui: en.ui })),
  ...ta.pages.map((p) => ({ ...p, ui: ta.ui })),
  ...kn.pages.map((p) => ({ ...p, ui: kn.ui })),
];

const INDEX_DIRS = new Set(['/', '/ta', '/kn', '/coimbatore', '/careers']);
const fileOf = (p) => (p.path === '/' ? 'index.html' : INDEX_DIRS.has(p.path) ? p.path.slice(1) + '/index.html' : p.path.slice(1) + '.html');
const urlOf = (p) => O + p.path;
const shareKey = (p) => (p.path === '/' ? 'home' : p.path.slice(1).replace(/\//g, '-'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const link = (href, text, attrs = '') => '<a href="' + href + '"' + (/^https?:/.test(href) ? ' rel="noopener"' : '') + attrs + '>' + text + '</a>';
/** Escapes text, then turns [text](url) into links and **text** into bold. */
const fmt = (s) => esc(s)
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, t, u) => link(u, t))
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const plain = (s) => String(s).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');

/* ---------- blocks ---------- */

function badge(ui, partner, id) {
  const href = esc(partner ? site.playPartner : site.playPoster);
  const attrs = (id ? ' id="' + id + '"' : '') + ' data-track="' + (partner ? 'partner_play_click' : 'play_store_click') + '" target="_blank" rel="noopener"';
  const label = ui.badgeAlt + ': ' + (partner ? ui.partnerApp : ui.posterApp);
  return '<a class="badge" href="' + href + '"' + attrs + '><img src="' + ui.badge + '" width="180" height="70" alt="' + esc(label) + '"></a>';
}

function demo(d) {
  return `<figure class="demo">
<div class="demo-screen">
<div class="demo-bar"><span>${esc(d.title)}</span><span class="demo-tag">${esc(d.label)}</span></div>
<p class="demo-input"><small>${esc(d.typedName)}</small><span${d.typedLang ? ' lang="' + d.typedLang + '"' : ''}><span class="typed">${esc(d.typed)}</span><span class="rest"></span></span></p>
<p class="bubble ai" data-step><small>${esc(d.aiName)}</small>${esc(d.question)}</p>
<p class="bubble me" data-step>${esc(d.answer)}</p>
<p class="demo-done" data-step>${esc(d.done)}</p>
</div>
<button type="button" class="replay" hidden>${esc(d.replay)}</button>
<figcaption>${esc(d.caption)}</figcaption>
</figure>
<script>(function(){var f=document.currentScript.previousElementSibling;if(!f||!window.matchMedia||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var s=f.querySelectorAll('[data-step]'),t=f.querySelector('.typed'),r=f.querySelector('.rest'),b=f.querySelector('.replay'),x=t.textContent,q=[];function type(n){t.textContent=x.slice(0,n);r.textContent=x.slice(n);if(n<x.length)q.push(setTimeout(type,32,n+1));else Array.prototype.forEach.call(s,function(e,i){q.push(setTimeout(function(){e.classList.add('on')},500+i*1000))})}function play(){q.forEach(clearTimeout);q=[];Array.prototype.forEach.call(s,function(e){e.classList.remove('on')});f.classList.add('playing');type(0)}b.hidden=false;b.addEventListener('click',play);play()})();</script>`;
}

function shots(ui, items) {
  const img = (s) => {
    const base = '/assets/screens/' + s.id;
    return `<img src="${base}-420.webp" srcset="${base}-280.webp 280w, ${base}-420.webp 420w, ${base}-560.webp 560w" sizes="(min-width:1000px) 200px, min(62vw, 194px)" width="560" height="1213" alt="${esc(s.alt)}" loading="lazy" decoding="async">`;
  };
  return '<ul class="shots" tabindex="0" aria-label="' + esc(ui.screensScroll) + '">' +
    items.map((s) => '<li><span class="phone">' + img(s) + '</span>' + esc(s.cap) + '</li>').join('') + '</ul>';
}

function cards(items) {
  return '<ul class="cards">' + items.map((c) => {
    const title = c.href ? link(c.href, esc(c.t), c.hreflang ? ' hreflang="' + c.hreflang + '"' : '') : esc(c.t);
    return '<li class="card"><h3>' + title + '</h3><p>' + fmt(c.d) + '</p></li>';
  }).join('') + '</ul>';
}

/** Both apps, the official badges and the iOS waitlist (js/download.js). */
function download(ui) {
  return `<link rel="stylesheet" href="/css/download.css">
<section class="sec dark" id="download"><div class="wrap">
<h2>Get the apps</h2><p>${esc(ui.live)}</p>
<div class="dl" id="downloadPanel" data-platform="desktop">
<p class="dl-detect" id="dlDetect" hidden></p>
<div class="apps">
<div class="app-col">
<h3>SevaGo</h3><p>For Posters: post tasks and get help nearby.</p>
<div class="dl-card dl-play">${badge(ui, false, 'playBtn')}</div>
<div class="dl-card dl-ios" id="iosCard">
<span class="dl-chip">Coming soon</span>
<a class="store-btn is-gold" id="appStoreBtn" data-track="app_store_click" href="#" target="_blank" rel="noopener" hidden>Get it on the App Store</a>
<p class="dl-ios-sub" id="iosSub">The iPhone app is not on the App Store yet.</p>
<button type="button" class="dl-apple" id="waitlistOpen" aria-expanded="false" aria-controls="waitlistForm">Join the iOS waitlist</button>
<form class="dl-form" id="waitlistForm" novalidate hidden autocomplete="on">
<div class="dl-field"><label for="wl-name">Your name</label>
<input type="text" id="wl-name" name="name" autocomplete="name" maxlength="80" required aria-describedby="err-name"><p class="dl-error" id="err-name" role="alert"></p></div>
<div class="dl-field"><label for="wl-contact">Phone number or email</label>
<input type="text" id="wl-contact" name="contact" inputmode="email" autocomplete="email" maxlength="254" required aria-describedby="err-contact"><p class="dl-error" id="err-contact" role="alert"></p></div>
<div class="dl-field"><label for="wl-city">City</label>
<input type="text" id="wl-city" name="city" list="wl-cities" autocomplete="address-level2" maxlength="60" required aria-describedby="err-city">
<datalist id="wl-cities"><option value="Bengaluru"><option value="Coimbatore"></datalist><p class="dl-error" id="err-city" role="alert"></p></div>
<div class="dl-hp" aria-hidden="true"><label for="wl-website">Leave this field empty</label><input type="text" id="wl-website" name="website" tabindex="-1" autocomplete="off"></div>
<div><label class="dl-consent"><input type="checkbox" name="consent" id="wl-consent" aria-describedby="err-consent">
<span>Notify me when SevaGo is available on iOS. I agree to be contacted about this launch. See the <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>
<p class="dl-error" id="err-consent" role="alert"></p></div>
<button type="submit" class="dl-submit" id="waitlistSubmit">Notify me when it’s live</button>
<p class="dl-status" id="waitlistStatus" role="status" aria-live="polite"></p>
<p class="dl-fine">No spam. One message when the iOS app is live.</p>
</form>
<div class="dl-success" id="waitlistSuccess" role="status" tabindex="-1" hidden>
<div class="tick" aria-hidden="true">✓</div><h3 id="successTitle">You're on the list.</h3>
<p id="successText">We'll notify you when SevaGo launches on iOS.</p>
</div>
</div>
</div>
<div class="app-col dl-partner">
<h3>SevaGo Partner</h3><p>For Partners: choose task offers nearby. Android only.</p>
${badge(ui, true, 'partnerPlayBtn')}
<p><a href="/partner">How to become a Partner</a></p>
</div>
</div>
</div>
</div></section>`;
}

function section(p, s) {
  if (s.type === 'download') return download(p.ui);
  const id = s.id ? ' id="' + s.id + '"' : '';
  let h = '<section class="sec' + (s.tone ? ' ' + s.tone : '') + '"' + id + '><div class="wrap"><h2>' + esc(s.h2) + '</h2>';
  (s.paras || []).forEach((x) => { h += '<p>' + fmt(x) + '</p>'; });
  if (s.list) h += '<ul class="list">' + s.list.map((x) => '<li>' + fmt(x) + '</li>').join('') + '</ul>';
  if (s.type === 'cards') h += cards(s.items);
  if (s.type === 'steps') h += '<ol class="steps">' + s.items.map((x) => '<li><h3>' + esc(x.t) + '</h3><p>' + fmt(x.d) + '</p></li>').join('') + '</ol>';
  if (s.type === 'screens') h += shots(p.ui, s.items) + '<p class="note">' + esc(s.note) + '</p>';
  if (s.after) h += '<p>' + fmt(s.after) + '</p>';
  if (s.more) h += '<p class="more">' + link(s.more.href, esc(s.more.t) + ' →') + '</p>';
  if (s.badge) h += '<p>' + badge(p.ui, false) + '</p>';
  return h + '</div></section>';
}

function faqBlock(p) {
  if (!p.faqs) return '';
  const heading = p.key === 'faq' ? '' : '<h2>' + esc(p.ui.faqH) + '</h2>';
  return '<section class="sec faq"><div class="wrap">' + heading +
    p.faqs.map((f) => '<details><summary>' + esc(f.q) + '</summary><p>' + fmt(f.a) + '</p></details>').join('') + '</div></section>';
}

function ctaBlock(p) {
  if (!p.cta) return '';
  const partner = p.cta === 'partner';
  const c = partner ? p.ui.ctaPartner : p.ui.ctaPoster;
  const ios = partner ? '' : '<p>' + link('/#download', esc(p.ui.iosWait), ' class="ios-link" data-track="waitlist_cta_click"') + '</p>';
  return `<section class="cta dark" aria-labelledby="cta-h"><div class="wrap"><h2 id="cta-h">${esc(c.h)}</h2><p>${esc(c.p)}</p>
<div class="hero-cta">${badge(p.ui, partner)}${ios}</div></div></section>`;
}

/* ---------- page frame ---------- */

const translationsOf = (p) => pages.filter((x) => x.key === p.key);
const altLinks = (p) => {
  const all = translationsOf(p);
  if (all.length < 2) return [];
  const list = all.map((x) => ({ lang: x.ui.hreflang, href: urlOf(x) }));
  list.push({ lang: 'x-default', href: list.find((x) => x.lang === 'en').href });
  return list;
};

function crumbTrail(p) {
  if (p.home || p.notFound) return [];
  const home = pages.find((x) => x.home && x.ui === p.ui);
  const trail = [{ n: p.ui.home, path: home.path }];
  if (p.parent) trail.push({ n: p.parent.name, path: p.parent.href });
  trail.push({ n: p.crumb, path: p.path });
  return trail;
}

const orgLd = () => ({
  '@type': 'Organization', '@id': O + '/#org', name: site.brand, legalName: site.orgName, url: O + '/',
  logo: O + '/assets/logo.jpg', email: site.email, sameAs: site.social,
  address: { '@type': 'PostalAddress', ...site.address },
});

const appLd = (partner) => ({
  '@type': 'SoftwareApplication', name: partner ? 'SevaGo Partner' : 'SevaGo',
  operatingSystem: 'Android', applicationCategory: partner ? 'BusinessApplication' : 'LifestyleApplication',
  url: partner ? site.playPartner : site.playPoster, installUrl: partner ? site.playPartner : site.playPoster,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, publisher: { '@id': O + '/#org' },
});

/** One LocalBusiness per city. Only Coimbatore has a published street address. */
function cityLd(p) {
  const coimbatore = p.city.name === 'Coimbatore';
  return {
    '@type': 'LocalBusiness', '@id': urlOf(p) + '#business', name: 'SevaGo ' + p.city.name, url: urlOf(p),
    image: O + '/assets/og/' + shareKey(p) + '.png', email: site.email, parentOrganization: { '@id': O + '/#org' },
    address: coimbatore
      ? { '@type': 'PostalAddress', ...site.address }
      : { '@type': 'PostalAddress', addressLocality: p.city.name, addressRegion: p.city.region, addressCountry: 'IN' },
    areaServed: { '@type': 'City', name: p.city.name },
  };
}

function jsonLd(p) {
  const url = urlOf(p);
  const graph = [orgLd(), {
    '@type': 'WebPage', '@id': url + '#page', url, name: p.title, description: p.description,
    inLanguage: p.ui.lang, dateModified: site.updated, publisher: { '@id': O + '/#org' },
  }];
  const trail = crumbTrail(p);
  if (trail.length) graph.push({ '@type': 'BreadcrumbList', itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.n, item: O + c.path })) });
  if (p.service) graph.push({
    '@type': 'Service', '@id': url + '#service', name: p.service, serviceType: p.service, url, description: p.description,
    provider: { '@id': O + '/#org' },
    areaServed: (p.path.startsWith('/coimbatore') ? ['Coimbatore'] : ['Bengaluru', 'Coimbatore']).map((name) => ({ '@type': 'City', name })),
  });
  if (p.city) graph.push(cityLd(p));
  if (p.path === '/') graph.push(appLd(false), appLd(true));
  if (p.partnerApp) graph.push(appLd(true));
  if (p.faqs) graph.push({ '@type': 'FAQPage', mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function head(p) {
  const url = urlOf(p);
  const image = O + '/assets/og/' + (p.notFound ? 'home' : shareKey(p)) + '.png';
  let h = `<!DOCTYPE html>
<html lang="${p.ui.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
`;
  if (p.notFound) h += '<meta name="robots" content="noindex">\n';
  else {
    h += `<link rel="canonical" href="${url}">\n<meta name="robots" content="index, follow, max-image-preview:large">\n`;
    h += altLinks(p).map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${a.href}">\n`).join('');
    if (p.path === '/') {
      if (site.verification.google) h += `<meta name="google-site-verification" content="${esc(site.verification.google)}">\n`;
      if (site.verification.bing) h += `<meta name="msvalidate.01" content="${esc(site.verification.bing)}">\n`;
    }
    h += `<meta property="og:type" content="website">
<meta property="og:site_name" content="SevaGo">
<meta property="og:locale" content="${p.ui.locale}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.h1)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${image}">
`;
  }
  h += `<meta name="theme-color" content="#0f1729">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/bricolage-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/dm-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>${CSS}</style>
`;
  if (!p.notFound) h += `<script type="application/ld+json">${jsonLd(p)}</script>\n`;
  return h + '</head>\n';
}

function header(p) {
  const ui = p.ui;
  const home = pages.find((x) => x.home && x.ui === ui).path;
  const links = ui.nav.map(([href, text]) => link(href, esc(text), href === p.path ? ' aria-current="page"' : '')).join('');
  return `<a class="skip" href="#main">${esc(ui.skip)}</a>
${ui.draft ? '<p class="draft">' + esc(ui.draft) + '</p>\n' : ''}<header class="top"><div class="wrap">
<a class="brand" href="${home}"><img src="/assets/logo-80.webp" alt="" width="40" height="40">SevaGo</a>
<nav class="nav-wide" aria-label="${esc(ui.mainNav)}">${links}</nav>
<details class="menu"><summary>${esc(ui.menu)}</summary><nav aria-label="${esc(ui.mainNav)}">${links}</nav></details>
</div></header>
`;
}

function footer(p) {
  const ui = p.ui, f = ui.footer;
  const col = (title, items) => '<div><h2>' + esc(title) + '</h2><ul>' + items.map((i) => '<li>' + i + '</li>').join('') + '</ul></div>';
  const home = pages.find((x) => x.home && x.ui === ui).path;
  const langs = [[en.ui, 'English', '/'], [ta.ui, 'தமிழ் (draft)', '/ta'], [kn.ui, 'ಕನ್ನಡ (draft)', '/kn']].map(([u, name, fallback]) => {
    const same = translationsOf(p).find((x) => x.ui === u);
    return link(same ? same.path : fallback, name, ' lang="' + u.hreflang + '" hreflang="' + u.hreflang + '"');
  });
  const tasks = (p.ui === en.ui ? en.TASKS : pages.find((x) => x.home && x.ui === ui).sections.find((s) => s.id === 'services').items);
  return `<footer class="foot"><div class="wrap">
<div class="foot-cols">
${col(f.product, ui.nav.map(([href, text]) => link(href, esc(text))))}
${col(f.tasks, tasks.map((t) => link(t.href, esc(t.t))))}
${col(f.cities, [link('/bengaluru', 'Bengaluru'), link('/coimbatore', 'Coimbatore')])}
${col(f.company, [link(home, esc(ui.home)), link('/careers', esc(f.careers)), link('/contact', esc(f.contact))])}
${col(f.legal, [link('/privacy', esc(f.privacy)), link('/terms', esc(f.terms)), link('/terms#payments', esc(f.refunds))])}
${col(f.languages, langs)}
</div>
<div class="legal"><p>© 2026 ${esc(site.orgName)} · CIN ${esc(site.cin)} · ${link('mailto:' + site.email, site.email)}</p>
<p>${esc(f.trademark)}</p></div>
</div></footer>
`;
}

function renderPage(p) {
  const ui = p.ui;
  const trail = crumbTrail(p);
  const crumbs = trail.length ? '<nav class="crumbs" aria-label="' + esc(ui.breadcrumb) + '"><ol>' + trail.map((c, i) =>
    '<li>' + (i === trail.length - 1 ? '<span aria-current="page">' + esc(c.n) + '</span>' : link(c.path, esc(c.n))) + '</li>').join('') + '</ol></nav>\n' : '';
  const trust = p.trust ? '<p class="trust">' + esc(p.trust) + '</p>\n' : '';
  const lead = p.lead.map((x) => '<p class="lead">' + fmt(x) + '</p>').join('\n');
  const art = p.demo ? '<div class="hero-art">' + demo(p.demo) + '</div>\n' : '';
  const heroCta = p.home ? '<div class="hero-cta">' + badge(ui, false) + '<p>' + link('/#download', esc(ui.iosWait), ' class="ios-link" data-track="waitlist_cta_click"') + '</p></div>\n<p>' + esc(ui.live) + '</p>\n' : '';
  const top = p.home
    ? `<div class="dark"><div class="wrap hero"><div>\n<h1>${esc(p.h1)}</h1>\n${lead}\n${trust}${heroCta}</div>\n${art}</div></div>`
    : `<div class="dark"><div class="wrap page-head${p.demo ? ' has-demo' : ''}"><div>\n${crumbs}<h1>${esc(p.h1)}</h1>\n${lead}\n${trust}</div>\n${art}</div></div>`;
  const scripts = ['<script src="/js/pages.js" defer></script>'];
  if (p.sections.some((s) => s.type === 'download')) scripts.push('<script src="/js/download.js" defer></script>');
  // Vercel Web Analytics, same origin, on the English home page only (as before)
  if (p.path === '/') scripts.push('<script defer src="/_vercel/insights/script.js"></script>');
  return head(p) + '<body>\n' + header(p) + '<main id="main">\n' + top + '\n' +
    p.sections.map((s) => section(p, s)).join('\n') + '\n' + faqBlock(p) + ctaBlock(p) +
    '\n</main>\n' + footer(p) + scripts.join('\n') + '\n</body>\n</html>\n';
}

const notFound = () => ({
  key: '404', path: '/404', notFound: true, ui: en.ui,
  title: 'Page not found | SevaGo',
  description: 'This page does not exist. Go to the SevaGo home page, the FAQ or the contact page.',
  h1: 'Page not found',
  lead: ['The page you asked for does not exist or has moved.'],
  sections: [{ type: 'cards', h2: 'Where to go next', items: [
    { href: '/', t: 'Home', d: 'What SevaGo is and how it works.' },
    { href: '/faq', t: 'FAQ', d: 'Answers to common questions.' },
    { href: '/contact', t: 'Contact and support', d: 'Reach the team.' },
  ] }],
});

/* ---------- sitemap, robots ---------- */

function sitemap() {
  const urls = pages.map((p) => ({ loc: urlOf(p), lastmod: site.updated, priority: p.priority, alts: altLinks(p) }))
    .concat(site.staticPages.map((s) => ({ loc: O + s.path, lastmod: s.lastmod, priority: s.priority, alts: [] })));
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls.map((u) => '  <url>\n    <loc>' + u.loc + '</loc>\n    <lastmod>' + u.lastmod + '</lastmod>\n    <priority>' + u.priority + '</priority>\n' +
      u.alts.map((a) => '    <xhtml:link rel="alternate" hreflang="' + a.lang + '" href="' + a.href + '"/>\n').join('') + '  </url>').join('\n') + '\n</urlset>\n';
}

const robots = () => 'User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: ' + O + '/sitemap.xml\n';

function outputs() {
  const o = {};
  pages.forEach((p) => { o[fileOf(p)] = renderPage(p); });
  o['404.html'] = renderPage(notFound());
  o['sitemap.xml'] = sitemap();
  o['robots.txt'] = robots();
  return o;
}

if (require.main === module) {
  const check = process.argv.includes('--check');
  const out = outputs();
  let bad = 0;
  for (const [rel, content] of Object.entries(out)) {
    const f = path.join(ROOT, rel);
    const cur = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null;
    if (check) { if (cur === null || lf(cur) !== lf(content)) { console.error('out of date:', rel); bad++; } continue; }
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, content);
  }
  if (check) process.exit(bad ? 1 : 0);
  console.log('wrote', Object.keys(out).length, 'files');
}

module.exports = { outputs, renderPage, sitemap, pages, fileOf, urlOf, shareKey };
