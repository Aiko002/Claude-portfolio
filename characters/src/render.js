/* Renders the hand-drawn character sources in this folder to the WebP layers the lawn uses (in characters/).
 *
 *   node characters/src/render.js            (needs Playwright: npm i -D playwright, then npx playwright install chromium)
 *
 * Each <g data-layer="name"> in a source SVG becomes characters/name.webp, cropped to what it draws and rendered
 * at 3x (or the source's data-scale), with the ink wobble and grain filter baked in. It prints each layer's x / y / width / height in the
 * drawing's own units: those are the numbers on its <image> in index.html (or views.js for the cat).
 * Keep a layer group itself free of transforms (put them on what's inside), so its measured box is right.
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const SCALE = 3;   // pixels per drawing unit, unless the source <svg> sets data-scale
const PAD = 3;     // room for the outline and the wobble, in drawing units

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent('<!doctype html><body></body>');
  const only = process.argv.slice(2);
  const files = fs.readdirSync(__dirname).filter((f) => f.endsWith('.svg') && (!only.length || only.includes(f)));
  for (const file of files) {
    const svg = fs.readFileSync(path.join(__dirname, file), 'utf8');
    const layers = await page.evaluate(async ({ svg, SCALE, PAD }) => {
      const host = document.createElement('div');
      host.innerHTML = svg;
      document.body.appendChild(host);
      const live = host.querySelector('svg');
      const scale = Number(live.dataset.scale) || SCALE;
      const out = [];
      for (const g of live.querySelectorAll('[data-layer]')) {
        const b = g.getBBox();
        const x = Math.floor(b.x - PAD); const y = Math.floor(b.y - PAD);
        const w = Math.ceil(b.x + b.width + PAD) - x; const h = Math.ceil(b.y + b.height + PAD) - y;
        const clone = live.cloneNode(true);
        clone.querySelectorAll('[data-layer]').forEach((n) => { if (n.dataset.layer !== g.dataset.layer) n.remove(); });
        clone.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
        clone.setAttribute('width', w * scale);
        clone.setAttribute('height', h * scale);
        const img = new Image();
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
        await img.decode();
        const c = document.createElement('canvas');
        c.width = w * scale; c.height = h * scale;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        out.push({ name: g.dataset.layer, x, y, w, h, data: c.toDataURL('image/webp', 0.92) });
      }
      host.remove();
      return out;
    }, { svg, SCALE, PAD });
    for (const l of layers) {
      fs.writeFileSync(path.join(__dirname, '..', `${l.name}.webp`), Buffer.from(l.data.split(',')[1], 'base64'));
      console.log(`${file}  ${l.name}.webp  x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}"`);
    }
  }
  await browser.close();
})();
