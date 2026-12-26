// Merekam insert layar per frame. Waktu kejadian diambil dari previz/timeline.js, batas shot dari previz/shots.json.
// node layar/rekam.mjs            semua insert + edit/home.png
// node layar/rekam.mjs 05 20 22   shot itu saja (home = edit/home.png)
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module'; import { spawnSync } from 'node:child_process';
import { makeTimeline, ease, clamp, lerp } from '../previz/timeline.js';
const M = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), puppeteer = (await import(createRequire(path.join(M, 'previz/x.js')).resolve('puppeteer-core'))).default;
const tl = makeTimeline(JSON.parse(fs.readFileSync(path.join(M, 'previz/shots.json')))), e = tl.ev, T = tl.T;
const u = (t, a, b) => ease((t - a) / (b - a)), mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// batas shot sama dengan susun.py: round(start*fps) sampai round(start shot berikutnya*fps). Python membulatkan .5 ke genap.
const pyr = x => { const f = Math.floor(x), d = x - f; return Math.abs(d - .5) < 1e-9 ? f + (f % 2) : Math.round(x); };
const batas = id => { const S = tl.data.shots, i = S.findIndex(s => s.id === id); return [pyr(S[i].start * 24), pyr(S[i + 1].start * 24)]; };
const pulse = (t, t0, d = .16) => { const k = (t - t0) / d + .5; return k > 0 && k < 1 ? Math.sin(Math.PI * k) : 0; };
// gerak mouse: lintasan sedikit melengkung
const mouse = (t, a, b, p, q, bend = 18) => { const k = u(t, a, b), [x, y] = mix(p, q, k), L = Math.hypot(q[0] - p[0], q[1] - p[1]), s = Math.sin(Math.PI * k) * bend; return [x + (q[1] - p[1]) / L * s, y - (q[0] - p[0]) / L * s]; };
const sisa = (t, id, d) => { const v = d * Math.exp(-(t - T(id)) / .06); return v < .5 ? 0 : v; }; // scroll trackpad yang melambat sendiri

const BALAS = [568, 470, 560]; // kamera shot 5, 20, 22: satu nilai yang sama
const PENUH = [0, 0, 1440]; // situs: jendela browser utuh, diam, sama di semua shot
const BAGIAN = { 13: 'layanan', 14: 'tentang', 16: 'klien', 18: 'proyek' };
// st = keadaan layar pada detik t. kam = [x, y, lebar] dalam px layar 1440x900
const SHOT = {
  '02': { hal: 'email.html', dsf: 4, rana: .22, st: t => ({ kursor: [432, 226], tekan: pulse(t, e.openMail), belum: t < e.openMail + .03 }), kam: t => mix(mix([0, 0, 1440], [518, 177, 586], u(t, T('02', .2), T('02', .55))), [520, 178, 578], u(t, T('02', .5), T('02', 2.9))) },
  '05': { hal: 'email.html', dsf: 4, clip: BALAS, kam: () => BALAS, st: t => { const d = t - tl.reply1.at(-1)[0], off = (d > .38 && d < .74) || (d > 1.1 && d < 1.46); return { teks: 'menarik,'.slice(0, tl.count(tl.reply1, t)), caret: !off }; } },
  '07': { hal: 'email.html', dsf: 6, clip: [540, 400, 440], st: () => ({ teks: 'menarik,', caret: true }), kam: t => mix([567, 418, 402], [569, 420, 393], (t - T('07')) / 1) },
  '09': {
    hal: 'pencarian.html', dsf: 3, st: t => {
      if (t < e.results) return { tahap: 'awal', teks: tl.SEARCH.slice(0, tl.SEARCH_PRE + tl.count(tl.searchB, t)), caret: t < e.enter, muat: t < e.enter ? 0 : .3 + 3 * (t - e.enter) };
      const p = mouse(t, e.results + .22, e.clickResult - .16, [742, 396], [296, 302]);
      return { tahap: 'hasil', kursor: p, hover: p[0] < 384 && p[1] < 316, tekan: pulse(t, e.clickResult) };
    }, kam: t => mix(mix([340, 214, 760], [345, 217, 750], u(t, T('09'), e.enter + .3)), [146, 92, 1040], u(t, e.enter - .04, e.results + .24))
  },
  '13': { situs: 1, d: 330, kam: () => PENUH },
  '14': { situs: 1, d: 300, kam: () => PENUH },
  '16': { situs: 1, d: 60, kam: () => PENUH },
  '18': { situs: 1, d: 300, kam: () => PENUH, kursor: t => t > e.clickProject + .2 ? {} : ({ kursor: mouse(t, T('18', .3), e.clickProject - .1, [1120, 720], [742, 640]), hover: true, tekan: pulse(t, e.clickProject) }) },
  '20': { hal: 'email.html?situs', dsf: 4, clip: BALAS, kam: () => BALAS, st: t => { const d = t - T('20'); return { teks: 'menarik,', caret: !(d > .3 && d < .66) }; } },
  '22': {
    hal: 'email.html?situs', dsf: 4, clip: BALAS, kam: () => BALAS, st: t => {
      const teks = 'menarik,' + tl.REST.slice(0, tl.REST_PRE + tl.count(tl.reply2b, t)), p = mouse(t, T('22', 1.15), e.clickSend - .1, [905, 612], [628, 724]), jari = p[0] < 686 && p[1] > 706;
      return t >= e.sent ? { teks, terkirim: +clamp(ease((t - e.sent) / .2), .02).toFixed(3), kursor: p } : { teks, caret: t < e.clickSend, kursor: t > T('22', 1.1) ? p : null, hover: t > T('22', 1.1) && jari, tekan: pulse(t, e.clickSend) };
    }
  },
};
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const srv = await new Promise(ok => { const s = http.createServer((q, r) => { const p = path.join(M, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(M + path.sep) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }); s.listen(0, '127.0.0.1', () => ok(s)); }), URL0 = `http://127.0.0.1:${srv.address().port}/layar/`;
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: true, protocolTimeout: 300000, args: ['--no-sandbox', '--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none', '--disable-lcd-text'] });
async function buka(hal, dsf, tinggi = 900) {
  const p = await b.newPage(); p.on('pageerror', x => console.error('halaman:', x.message)); p.on('response', r => r.status() >= 400 && !r.url().includes('favicon') && console.error('tidak ada:', r.url()));
  await p.setViewport({ width: 1440, height: tinggi, deviceScaleFactor: dsf }); await p.goto(URL0 + hal, { waitUntil: 'networkidle0' });
  if (tinggi !== 900) await p.evaluate(h => { document.querySelector('iframe').style.height = `${h}px`; return new Promise(r => setTimeout(r, 200)); }, tinggi - 84);
  for (const f of p.frames()) await f.evaluate(async () => { const s = document.createElement('style'); s.textContent = '*{transition:none!important}html{scroll-behavior:auto!important}'; document.head.append(s); await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => { }))); });
  return p;
}
async function rekam(id) {
  const S = SHOT[id], dir = fs.mkdtempSync(path.join(os.tmpdir(), `nirmala-${id}-`)), [a, z] = batas(id), kunci = new Map(), out = [], p = await buka(S.situs ? 'situs.html' : S.hal, S.situs ? 2 : S.dsf, S.situs ? 810 : 900);
  const f = S.situs && p.frames().find(x => x.url().includes('/website/')), dasar = f && await f.evaluate(i => document.getElementById(i).offsetTop - 72, BAGIAN[id]);
  const c = S.clip ? { x: S.clip[0] - 4, y: S.clip[1] - 4, width: S.clip[2] + 8, height: S.clip[2] * 9 / 16 + 8 } : { x: 0, y: 0, width: 1440, height: S.situs ? 810 : 900 };
  let klik = false;
  for (let n = a; n < z; n++) {
    const t = n / 24, t2 = t + (S.rana || .5) / 24; // rana setengah frame, hanya untuk buram gerak
    {
      const st = f ? { y: dasar - Math.round(2 * sisa(t, id, S.d)) / 2, foto: id === '18' && t >= e.clickProject + .04 ? Math.min(560, Math.round((t - e.clickProject - .04) * 1000)) : null, ...(S.kursor?.(t) || {}) } : S.st(t);
      if (st.kursor) st.kursor = st.kursor.map(v => Math.round(v * 8) / 8); if (st.foto > 60 && st.kursor) st.kursor = [742, 640]; if (st.tekan) st.tekan = +st.tekan.toFixed(2);
      const key = JSON.stringify(st); let i = kunci.get(key);
      if (i === undefined) {
        i = kunci.size; kunci.set(key, i);
        if (f) {
          if (st.foto !== null && !klik) { klik = true; await f.evaluate(async () => { document.querySelectorAll('.prj button')[4].click(); await document.querySelector('#foto>img').decode(); }); }
          await f.evaluate(s => { scrollTo(0, s.y); if (s.foto !== null) for (const a of document.getAnimations()) { a.pause(); a.currentTime = s.foto; } }, st);
          // tangan di atas kartu, panah biasa setelah foto terbuka
          await p.evaluate(s => kursor(s.kursor, s.foto === null && s.kursor && s.kursor[0] < 919 && s.kursor[1] > 520, s.tekan), st);
          await f.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
        } else await p.evaluate(s => { atur(s); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }, st);
        await p.screenshot({ path: path.join(dir, `${i}.${S.hal?.startsWith('email') ? 'png' : 'jpg'}`), clip: c, optimizeForSpeed: true, ...(S.hal?.startsWith('email') ? {} : { quality: 98 }) });
      }
      out.push({ i, a: S.kam(t), b: S.kam(t2), gulir: f ? sisa(t, id, S.d) - sisa(t2, id, S.d) : 0 });
    }
  }
  await p.close(); const dsf = S.situs ? 2 : S.dsf;
  fs.writeFileSync(path.join(dir, 'frame.json'), JSON.stringify({ asal: [c.x, c.y], dsf, tembus: id === '13', frame: out }));
  const r = spawnSync('uv', ['run', '-q', path.join(M, 'layar/kamera.py'), dir, path.join(M, `edit/layar/shot-${id}.mp4`)], { stdio: 'inherit' });
  fs.rmSync(dir, { recursive: true }); console.log(id, `frame ${a}–${z - 1}`, z - a, 'frame,', kunci.size, 'gambar', r.status ? 'GAGAL' : '');
}
fs.mkdirSync(path.join(M, 'edit/layar'), { recursive: true });
const mau = process.argv.slice(2), daftar = mau.length ? mau : [...Object.keys(SHOT), 'home'];
for (const id of daftar) if (id === 'home') { const p = await buka('situs.html', 4 / 3); await p.screenshot({ path: path.join(M, 'edit/home.png') }); await p.close(); console.log('edit/home.png'); } else await rekam(id);
await b.close(); srv.close();
