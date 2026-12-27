// Merekam insert layar per frame. node layar/rekam.mjs [02 04 06 07 08 09]. Shot 08 = gambar layar untuk ditempel di laptop.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module'; import { spawn } from 'node:child_process';
import { evLayar as e, GESER, batas, hitung } from '../edit/waktu.mjs';
const M = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), pp = (await import(createRequire(path.join(M, '../menarik-koma/previz/x.js')).resolve('puppeteer-core'))).default;
const kl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => { x = kl(x); return x * x * (3 - 2 * x); };
const u = (t, a, b) => ease((t - a) / (b - a)), mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const pulse = (t, t0, d = .16) => { const k = (t - t0) / d + .5; return k > 0 && k < 1 ? Math.sin(Math.PI * k) : 0; };
const mouse = (t, a, b, p, q, bend = 18) => { const k = u(t, a, b), [x, y] = mix(p, q, k), L = Math.hypot(q[0] - p[0], q[1] - p[1]), s = Math.sin(Math.PI * k) * bend; return [x + (q[1] - p[1]) / L * s, y - (q[0] - p[0]) / L * s]; };
const posisi = t => e.gulir.reduce((y, [t0, d]) => y + (t > t0 ? d * (1 - Math.exp(-(t - t0) / .11)) * kl((t - t0) / .05) : 0), 0);
const kedip = (t, t0) => t < t0 + .45 || (t - t0) % 1 > .5;
const BACA = [[300, 186, 620], [304, 194, 580]], BALAS = [314, 500, 480];
const S = {
  '02': { hal: 'email.html?masuk', dsf: 4, st: t => ({ belum: 1, kursor: mouse(t, 4.5, 5.3, [705, 432], [640, 281]), tekan: pulse(t, e.buka) }), kam: t => mix(mix([0, 0, 1440], [304, 172, 640], u(t, 4.06, 4.5)), BACA[0], u(t, 4.4, 6)) },
  '04': { hal: 'email.html', dsf: 4, st: t => { const n = hitung(e.ketik, t), b = t >= e.balas + .04; return { teks: b ? 'Menarik,'.slice(0, n) : null, caret: b && kedip(t, Math.max(e.balas, ...e.ketik.filter(x => x <= t))), kursor: t < 8.5 ? mouse(t, 6.35, 7, [640, 281], [770, 446]) : t < 10 ? mouse(t, 8.6, 9.32, [770, 446], [376, 568]) : null, hover: !b && t > 9.2, tekan: pulse(t, e.balas) }; }, kam: t => mix(mix(mix(BACA[0], BACA[1], (t - 6) / 3.2), BALAS, u(t, 8.95, 9.75)), [316, 510, 430], u(t, 10.6, 12.6)) },
  '06': { hal: 'pencarian.html', dsf: 3, st: t => { if (t < e.hasil) return { tahap: 'awal', teks: 'furnisolusi'.slice(0, 3 + hitung(e.cari, t)), caret: t < e.enter, muat: t < e.enter ? 0 : .3 + 4 * (t - e.enter) }; const p = mouse(t, 14.6, 15.3, [742, 470], [330, 304]); return { tahap: 'hasil', kursor: p, hover: p[0] < 748 && p[1] < 314 && p[1] > 284, tekan: pulse(t, e.klikHasil) }; }, kam: t => mix(mix([385, 170, 670], [392, 175, 655], u(t, 13.2, 14.2)), [150, 78, 900], u(t, e.enter - .02, e.hasil + .22)) },
  '07': { hal: 'situs.html', dsf: 2, situs: 1, tinggi: 810, st: t => ({ y: posisi(t), kursor: [1046, 560] }), kam: t => mix([0, 0, 1440], [176, 196, 1090], u(t, 18.05, 18.75)) },
  '08': { hal: 'situs.html', dsf: 1, situs: 1, tinggi: 900, st: t => ({ y: Math.min(1414, posisi(t)), kursor: [1046, 560] }) },
  '09': { hal: 'email.html?situs', dsf: 4, st: t => { if (t >= e.lapor + .05) return { spam: +kl((t - e.lapor - .05) / .15, .02).toFixed(2), kursor: [362, 173] }; const p = mouse(t, 22, 22.5, [640, 660], [362, 173], 30); return { teks: 'Menarik,'.slice(0, 8 - hitung(e.hapus, t)), caret: kedip(t, Math.max(21.1, ...e.hapus.filter(x => x <= t))), kursor: t > 21.95 ? p : null, lapor: t > 22.44, hover: t > 22.44, tekan: pulse(t, e.lapor) }; }, kam: t => mix(mix(BALAS, [300, 132, 520], u(t, 21.93, 22.42)), [0, 380, 920], u(t, e.lapor + .04, e.lapor + .4)) },
};
const b = await pp.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files', '--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none', '--disable-lcd-text'] });
async function rekam(id) {
  const s = S[id], T = s.tinggi || 900, [a, z] = batas(id), dir = id === '08' ? path.join(M, 'edit/layar/08') : fs.mkdtempSync(path.join(os.tmpdir(), `furni-${id}-`)), kunci = new Map(), out = [];
  fs.mkdirSync(dir, { recursive: true });
  const p = await b.newPage(); p.on('pageerror', x => console.error(id, 'halaman:', x.message));
  await p.setViewport({ width: 1440, height: T, deviceScaleFactor: s.dsf }); await p.goto('file://' + path.join(M, 'layar', s.hal), { waitUntil: 'load' });
  if (s.situs) await p.evaluate(h => { document.querySelector('iframe').style.height = h + 'px'; }, T - 84);
  for (const f of p.frames()) await f.evaluate(async () => { const c = document.createElement('style'); c.textContent = '*{transition:none!important}html{scroll-behavior:auto!important}'; document.head.append(c); await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => { }))); });
  const f = s.situs && p.frames().find(x => x.url().includes('/website/')), jpg = !s.hal.startsWith('email');
  for (let n = a; n < z; n++) {
    const t = n / 24 + (id < '07' ? GESER : 0), t2 = t + .5 / 24, st = s.st(t); if (st.kursor) st.kursor = st.kursor.map(v => Math.round(v * 4) / 4); if (st.tekan) st.tekan = +st.tekan.toFixed(2); if (f) st.y = Math.round(st.y * 2) / 2;
    const key = JSON.stringify(st); let i = kunci.get(key);
    if (i === undefined) {
      i = kunci.size; kunci.set(key, i); if (f) await f.evaluate(y => scrollTo(0, y), st.y);
      await p.evaluate(s => { if (s.y !== undefined) kursor(s.kursor); else if (s.spam) { spam(); const q = document.querySelector('#tst'); q.style.opacity = s.spam; kursor(s.kursor); } else { atur(s); if (s.lapor) { lapor(); kursor(s.kursor, 1, s.tekan); } } return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }, st);
      await p.screenshot({ path: path.join(dir, `${i}.${jpg ? 'jpg' : 'png'}`), clip: { x: 0, y: 0, width: 1440, height: T }, optimizeForSpeed: true, ...(jpg ? { quality: 97 } : {}) });
    }
    out.push({ i, a: s.kam?.(t), b: s.kam?.(t2), gulir: f ? st.y === undefined ? 0 : posisi(t2) - posisi(t) : 0 });
  }
  await p.close(); fs.writeFileSync(path.join(dir, 'frame.json'), JSON.stringify({ asal: [0, 0], dsf: s.dsf, tembus: true, frame: out }));
  if (id !== '08') { const r = await new Promise(ok => spawn('uv', ['run', '-q', path.join(M, 'layar/kamera.py'), dir, path.join(M, `edit/layar/shot-${id}.mp4`)], { stdio: 'inherit' }).on('close', ok)); fs.rmSync(dir, { recursive: true }); if (r) console.log(id, 'GAGAL'); }
  console.log(id, z - a, 'frame', kunci.size, 'gambar');
}
const mau = process.argv.slice(2); await Promise.all((mau.length ? mau : Object.keys(S)).map(rekam)); await b.close();
