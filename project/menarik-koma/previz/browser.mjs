// Server lokal kecil + Chrome headless
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import puppeteer from 'puppeteer-core';
export const DIR = path.dirname(fileURLToPath(import.meta.url));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
export const serve = () => new Promise(ok => { const s = http.createServer((q, r) => { const p = path.join(DIR, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!p.startsWith(DIR) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }); s.listen(+process.env.PORT || 0, '127.0.0.1', () => ok(s)); });
export async function open(port) {
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true, protocolTimeout: 600000, args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', `--use-angle=${process.env.ANGLE || 'gl-egl'}`] });
  const p = await b.newPage(); p.on('pageerror', e => console.error('halaman:', e.message)); p.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && console.error('console:', m.text()));
  await p.goto(`http://127.0.0.1:${port}/index.html?render`); await p.waitForFunction('window.ready', { timeout: 60000 }); return { b, p };
}
export const save = (file, url) => fs.writeFileSync(file, Buffer.from(url.split(',')[1], 'base64'));
