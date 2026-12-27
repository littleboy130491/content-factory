// Suara potongan: node edit/audio.mjs edit/audio.wav. Lisensi: bunyi/LISENSI.md, musik/LISENSI.md
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url'; import { ev, DURASI, SHOT } from './waktu.mjs';
const D = path.dirname(fileURLToPath(import.meta.url)), SR = 48000, N = DURASI * SR, L = new Float32Array(N), R = new Float32Array(N);
let sd = 20261226; const rnd = () => { sd = (sd + 0x6D2B79F5) | 0; let t = Math.imul(sd ^ sd >>> 15, 1 | sd); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const muat = (f, ch) => new Float32Array(spawnSync('ffmpeg', ['-v', 'error', '-i', path.join(D, f), '-ac', String(ch), '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 }).stdout.buffer.slice(0));
for (const c of [L, R]) { let a = 0, b = 0; for (let i = 0; i < N; i++) { const w = rnd() * 2 - 1; a += .012 * (w - a); b += .05 * (w - b); c[i] += a * .045 + b * .008; } } // suara ruangan
const taruh = (x, t, g, pan = 0) => { const a = Math.round(t * SR); for (let i = 0; i < x.length && a + i < N; i++) if (a + i >= 0) { L[a + i] += x[i] * g * (1 - Math.max(0, pan)); R[a + i] += x[i] * g * (1 + Math.min(0, pan)); } };
const rec = { a: muat('bunyi/2536.mp3', 1), b: muat('bunyi/2538.mp3', 1), klik: muat('bunyi/2997.mp3', 1), notif: muat('bunyi/2354.mp3', 1) };
const KETUK = [['a', .195, .2], ['a', .8, .18], ['a', 1.95, .2], ['a', 2.565, .2], ['a', 3.525, .2], ['a', 7.02, .2], ['a', 8.15, .18], ['a', 8.88, .2], ['b', .585, .2], ['b', 1.405, .2], ['b', 4.51, .16], ['b', 4.885, .16]].map(([r, t, d]) => { const x = rec[r].slice(Math.round((t - .012) * SR), Math.round((t - .012 + d) * SR)); let p = 0; for (const v of x) p = Math.max(p, Math.abs(v)); return x.map((v, i) => v / p * Math.min(1, i / 96) * Math.min(1, (x.length - i) / 1400)); });
let k0 = -1; const ketuk = (t, g = 1) => { let k; do k = Math.floor(rnd() * KETUK.length); while (k === k0); k0 = k; taruh(KETUK[k], t - .012, g * (.1 + rnd() * .06), (rnd() - .5) * .3); };
ev.ketik.forEach(t => ketuk(t)); ev.cari.forEach(t => ketuk(t, .9)); ketuk(ev.enter, 1.15);
{ const x = KETUK[4]; ev.hapus.forEach(t => taruh(x, t - .012, .1 + rnd() * .025, .15)); } // tombol hapus: tombol yang sama berulang
for (const t of [ev.buka, ev.balas, ev.klikHasil, ev.lapor]) taruh(rec.klik.slice(Math.round(.185 * SR), Math.round(.5 * SR)), t - .012, .16);
{ let e = 0; const n = SR / 2; for (let i = 0; i < n; i++) e += rec.notif[i] ** 2; taruh(rec.notif, ev.notif - .02, .0135 / Math.sqrt(e / n), .2); }
{ // buku jatuh ke meja: suara asli klip, puncaknya di 2,31 s
  const x = muat('../klip-720/01-t.mp4', 1).slice(Math.round(2.25 * SR), Math.round(2.85 * SR)); let p = 0; for (const v of x) p = Math.max(p, Math.abs(v));
  taruh(x.map((v, i) => v / p * Math.min(1, i / 1400) * Math.min(1, (x.length - i) / 6000)), ev.jatuh - .06, .2, -.05);
}
for (const [t] of ev.gulir) { let y = 0, z = 0; const n = Math.round(.26 * SR), x = new Float32Array(n); for (let i = 0; i < n; i++) { const w = rnd() * 2 - 1; y += .05 * (w - y); z += .02 * (y - z); x[i] = (y - z) * Math.sin(Math.PI * i / n) ** 1.5; } taruh(x, t, .16, -.1); }
// House 02 sampai koma; sunyi saat ragu; Green Chair selama website; House lagi saat memutar buku, akor penutup jatuh di logo
const musik = (l, t0, t1, src, g, masuk, keluar) => { const a = Math.round(t0 * SR), n = Math.round((t1 - t0) * SR), b = Math.round(src * SR); for (let i = 0; i < n && a + i < N; i++) { const x = i / SR, v = g * Math.min(1, x / masuk) * Math.min(1, (n - i) / SR / keluar); L[a + i] += (l[2 * (b + i)] || 0) * v; R[a + i] += (l[2 * (b + i) + 1] || 0) * v; } };
const house = muat('musik/house-02.mp3', 2), BIRAMA = 4 * 60 / 122.95, t3 = ev.logo - 2 * BIRAMA - .02;
musik(house, .08, ev.ketik.at(-1) + .1, 15.42, .08, .02, .12);
musik(muat('musik/green-chair.mp3', 2), SHOT.find(s => s[0] === '07')[1], 21.13, 20.17, .086, .015, .4);
musik(house, t3, DURASI, 101.87 - 2 * BIRAMA - .02, .085, .02, .6);
const o = Buffer.alloc(N * 8); for (let i = 0; i < N; i++) { o.writeFloatLE(Math.tanh(L[i] * 3) * .687, i * 8); o.writeFloatLE(Math.tanh(R[i] * 3) * .687, i * 8 + 4); }
const m = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', '-', '-af', 'aresample=192000,volume=10.2dB,alimiter=limit=.66:attack=2:release=60:level=0:latency=1,aresample=48000', '-c:a', 'pcm_s16le', process.argv[2]], { input: o, maxBuffer: 1 << 28 }); if (m.status) throw new Error(String(m.stderr));
