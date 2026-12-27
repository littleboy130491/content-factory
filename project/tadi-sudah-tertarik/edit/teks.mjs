// Teks penutup dan logo: node edit/teks.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const D = path.dirname(fileURLToPath(import.meta.url)), pp = (await import(createRequire(path.join(D, '../../menarik-koma/previz/x.js')).resolve('puppeteer-core'))).default;
const b = await pp.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }), p = await b.newPage(); await p.setViewport({ width: 1920, height: 1080 });
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(D, 'logo-imajiner.png')).toString('base64');
const baris = (y, t) => `<p style="position:absolute;left:0;right:0;top:${y}px;margin:0;text-align:center;font:400 58px/1.3 'Noto Serif',serif;color:#fff;text-shadow:0 0 30px rgb(0 0 0/.3)">${t}</p>`;
const T = { teks: baris(846, 'Berapa banyak calon klien yang pergi<br>karena website Anda kurang meyakinkan?'), logo: `<img src="${logo}" style="position:absolute;width:420px;left:750px;top:880px">` };
for (const [n, h] of Object.entries(T)) { await p.setContent(`<body style="margin:0">${h}`); await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())])); await p.screenshot({ path: path.join(D, `${n}.png`), omitBackground: true }); } await b.close();
