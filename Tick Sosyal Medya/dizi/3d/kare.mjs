// kare.mjs: b1.html'den kare alır.
//   node kare.mjs --sheet=1,3,5 [--w=360] --out=out/b1/sheet.jpg     seçili anlar yan yana
//   node kare.mjs --frames [--fps=30] [--from=0 --to=50.5] [--workers=3]  → out/b1/frames/f00000.jpg
import puppeteer from 'puppeteer-core';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { mkdirSync, existsSync } from 'node:fs';
import { extname, join, resolve, dirname } from 'node:path';
import { execFileSync } from 'node:child_process';

const A = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const PAGE = A.page || 'b1';
const ROOT = resolve(import.meta.dirname, '../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.ttf': 'font/ttf', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer(async (req, res) => {
  try { const p = join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); const b = await readFile(p); res.writeHead(200, { 'Content-Type': TYPES[extname(p)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const port = srv.address().port;
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--ignore-gpu-blocklist', '--enable-webgl', '--use-angle=metal', '--window-size=1080,1920'] });
async function open() {
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.log('[err]', e.message));
  page.on('console', m => { const t = m.text(); if (!/GPU stall|WebGL: INVALID|404/.test(t)) console.log('[page]', t); });
  await page.goto(`http://localhost:${port}/dizi/3d/${PAGE}.html`);
  await page.waitForFunction('window.READY === true', { timeout: 180000 });
  return page;
}
const OUT = `out/${PAGE}`;
if (A.sheet) {
  const page = await open(), times = String(A.sheet).split(',').map(Number), w = +(A.w || 360), tmp = `${OUT}/tmp`; mkdirSync(tmp, { recursive: true });
  const files = [];
  for (const [i, t] of times.entries()) { await page.evaluate(t => window.renderAt(t), t); const f = `${tmp}/s${i}.jpg`; await page.screenshot({ path: f, type: 'jpeg', quality: 88 }); files.push(f); }
  const out = A.out || `${OUT}/sheet.jpg`; mkdirSync(dirname(out), { recursive: true });
  const cols = +(A.cols || Math.min(files.length, 5)), rows = Math.ceil(files.length / cols);
  const inputs = files.flatMap(f => ['-i', f]);
  const fl = files.map((_, i) => `[${i}]scale=${w}:-1[v${i}]`).join(';');
  const pad = cols * rows - files.length; let lay = files.map((_, i) => `[v${i}]`).join('');
  let extra = ''; for (let i = 0; i < pad; i++) { extra += `;color=black:s=${w}x${Math.round(w * 16 / 9)}:d=1[p${i}]`; lay += `[p${i}]`; }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', `${fl}${extra};${lay}xstack=inputs=${cols * rows}:layout=${Array.from({ length: cols * rows }, (_, i) => `${(i % cols) ? Array.from({ length: i % cols }, () => 'w0').join('+') : 0}_${Math.floor(i / cols) ? Array.from({ length: Math.floor(i / cols) }, () => 'h0').join('+') : 0}`).join('|')}`, '-frames:v', '1', out]);
  console.log(out);
} else if (A.frames) {
  const fps = +(A.fps || 30), from = +(A.from || 0), to = +(A.to || 50.5), dir = `${OUT}/frames`; mkdirSync(dir, { recursive: true });
  const n0 = Math.round(from * fps), n1 = Math.round(to * fps), workers = +(A.workers || 3);
  const todo = []; for (let n = n0; n < n1; n++) { const f = `${dir}/f${String(n).padStart(5, '0')}.jpg`; if (!existsSync(f) || A.force) todo.push([n, f]); }
  console.log('kare:', todo.length); let done = 0; const t0 = Date.now();
  await Promise.all(Array.from({ length: workers }, async (_, w) => {
    const page = await open();
    for (let i = w; i < todo.length; i += workers) {
      const [n, f] = todo[i]; await page.evaluate(t => window.renderAt(t), n / fps); await page.screenshot({ path: f, type: 'jpeg', quality: 92 });
      if (++done % 100 === 0) console.log(done, '/', todo.length, ((Date.now() - t0) / done).toFixed(0), 'ms/kare');
    }
  }));
}
await browser.close(); srv.close();
