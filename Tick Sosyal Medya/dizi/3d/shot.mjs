// shot.mjs: sahneyi headless Chrome'da render edip PNG kaydeder.
//   node shot.mjs <scene> <out.png> [w] [h]
import puppeteer from 'puppeteer-core';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const [scene = 'lineup', out = `out/${scene}.png`, w = 1080, h = 1920] = process.argv.slice(2);
const ROOT = resolve(import.meta.dirname, '../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg' };
const srv = http.createServer(async (req, res) => {
  try { const p = join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); const b = await readFile(p); res.writeHead(200, { 'Content-Type': TYPES[extname(p)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const port = srv.address().port;
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--ignore-gpu-blocklist', '--enable-webgl', '--use-angle=metal', `--window-size=${w},${h}`] });
const page = await browser.newPage();
await page.setViewport({ width: +w, height: +h, deviceScaleFactor: 1 });
page.on('console', m => { const t = m.text(); if (!/GPU stall|WebGL: INVALID/.test(t)) console.log('[page]', t); });
page.on('pageerror', e => console.log('[err]', e.message));
const t0 = Date.now();
await page.goto(`http://localhost:${port}/dizi/3d/index.html?scene=${scene}&w=${w}&h=${h}`);
await page.waitForFunction('window.READY === true', { timeout: 120000 });
const { mkdirSync } = await import('node:fs'); mkdirSync(resolve(out, '..'), { recursive: true });
await (await page.$('canvas')).screenshot({ path: out });
console.log(out, Date.now() - t0, 'ms');
await browser.close(); srv.close();
