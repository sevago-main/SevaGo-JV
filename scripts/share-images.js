'use strict';
/**
 * Makes the 1200x630 share image for every page (assets/og/<page>.png) and the small icons,
 * by screenshotting a simple card in headless Chrome. Run after changing a page heading:
 *
 *   node scripts/share-images.js            (set CHROME to the browser path if needed)
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pages, shareKey } = require('./build-seo');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'og');
const CHROME = process.env.CHROME || (process.platform === 'win32'
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sg-og-'));
const asset = (rel) => 'data:' + (rel.endsWith('.woff2') ? 'font/woff2' : 'image/jpeg') + ';base64,' + fs.readFileSync(path.join(ROOT, rel)).toString('base64');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const logo = asset('assets/logo.jpg');
const fonts = `@font-face{font-family:B;font-weight:700 800;src:url(${asset('assets/fonts/bricolage-latin.woff2')})}
@font-face{font-family:D;font-weight:400 700;src:url(${asset('assets/fonts/dm-latin.woff2')})}`;

function shoot(html, file, width, height) {
  const src = path.join(tmp, 'card.html');
  fs.writeFileSync(src, html);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=' + width + ',' + height, '--screenshot=' + file, 'file:///' + src.replace(/\\/g, '/')], { stdio: 'pipe' });
}

fs.mkdirSync(OUT, { recursive: true });
for (const p of pages) {
  const indic = p.ui.hreflang !== 'en';
  const size = indic ? 52 : p.h1.length > 46 ? 64 : 76;
  shoot(`<!doctype html><meta charset="utf-8"><style>${fonts}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;color:#fff;font-family:D,'Nirmala UI',sans-serif;
background:radial-gradient(900px 500px at 90% -10%,#0a46c0 0,transparent 65%),#0f1729;padding:76px 84px;display:flex;flex-direction:column;justify-content:space-between}
header{display:flex;align-items:center;gap:22px;font:800 46px B,sans-serif}
header img{width:84px;height:84px;border-radius:20px}
h1{font:800 ${size}px/1.2 B,'Nirmala UI',sans-serif;max-width:1000px}
footer{display:flex;justify-content:space-between;font-size:30px;color:#c3cde6;border-top:4px solid #ffc107;padding-top:26px}
</style><header><img src="${logo}" alt="">SevaGo</header><h1>${esc(p.h1)}</h1>
<footer><span>${esc(p.ui.live)}</span><span>sevago.co.in</span></footer>`, path.join(OUT, shareKey(p) + '.png'), 1200, 630);
}
console.log('wrote', pages.length, 'share images');
