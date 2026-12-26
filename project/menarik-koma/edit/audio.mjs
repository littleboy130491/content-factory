// Audio sementara untuk potongan live-action. Turunan previz/audio.mjs dengan musik sungguhan, tanpa bunyi taruh gelas dan ketikan di shot 23.
// node edit/audio.mjs edit/audio.wav
import fs from 'node:fs'; import { spawnSync } from 'node:child_process'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { makeTimeline } from '../previz/timeline.js';
const dir = path.dirname(fileURLToPath(import.meta.url)), tl = makeTimeline(JSON.parse(fs.readFileSync(path.join(dir, '../previz/shots.json')))), { ev, T } = tl;
const SR = 48000, N = Math.round(tl.frames / tl.fps * SR), L = new Float32Array(N), R = new Float32Array(N), TAU = 2 * Math.PI;
let sd = 20261225; const rnd = () => { sd = (sd + 0x6D2B79F5) | 0; let t = Math.imul(sd ^ sd >>> 15, 1 | sd); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const put = (t0, d, fn, g = 1, pan = 0) => { const a = Math.round(t0 * SR), n = Math.round(d * SR); for (let i = 0; i < n && a + i < N; i++) if (a + i >= 0) { const v = fn(i / SR) * g; L[a + i] += v * (1 - Math.max(0, pan)); R[a + i] += v * (1 + Math.min(0, pan)); } };
// suara ruangan
for (const ch of [L, R]) { let a = 0, b = 0; for (let i = 0; i < N; i++) { const w = rnd() * 2 - 1; a += .012 * (w - a); b += .05 * (w - b); ch[i] += a * .045 + b * .008; } }
const noise = f => { let y = 0, z = 0; return () => { const w = rnd() * 2 - 1; y += f * (w - y); z += .02 * (y - z); return y - z; }; };
// ketikan, klik, dan notifikasi: rekaman sungguhan (edit/bunyi/LISENSI.md), satu ketukan dipotong lalu diletakkan di waktunya
const rekaman = n => new Float32Array(spawnSync('ffmpeg', ['-v', 'error', '-i', path.join(dir, `bunyi/${n}.mp3`), '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 }).stdout.buffer.slice(0));
const rec = { a: rekaman(2536), b: rekaman(2538), klik: rekaman(2997), notif: rekaman(process.env.NOTIF || 2354) };
const KETUK = [['a', .195, .2], ['a', .8, .18], ['a', 1.95, .2], ['a', 2.565, .2], ['a', 3.525, .2], ['a', 6.44, .14], ['a', 7.02, .2], ['a', 8.15, .18], ['a', 8.88, .2], ['b', .585, .2], ['b', 1.245, .14], ['b', 1.405, .2], ['b', 2.59, .13], ['b', 4.51, .16], ['b', 4.885, .16]]
  .map(([r, t, d]) => { const x = rec[r].slice(Math.round((t - .012) * SR), Math.round((t - .012 + d) * SR)); let p = 0; for (const v of x) p = Math.max(p, Math.abs(v)); return x.map((v, i) => v / p * Math.min(1, i / 96) * Math.min(1, (x.length - i) / 1400)); });
const tempelkan = (x, t, g, pan = 0) => { const a = Math.round(t * SR); for (let i = 0; i < x.length && a + i < N; i++) if (a + i >= 0) { L[a + i] += x[i] * g * (1 - Math.max(0, pan)); R[a + i] += x[i] * g * (1 + Math.min(0, pan)); } };
let akhir = -1; const key = (t, g = 1) => { let k; do k = Math.floor(rnd() * KETUK.length); while (k === akhir); akhir = k; tempelkan(KETUK[k], t - .012, g * (.1 + rnd() * .08), (rnd() - .5) * .3); };
const click = t => tempelkan(rec.klik.slice(Math.round(.185 * SR), Math.round(.5 * SR)), t - .012, .16);
for (const [t, c] of ev.keys.filter(k => k[0] < T('23'))) key(t, (t >= T('08') && t < T('10') ? .62 : t >= T('23') ? .28 : t >= T('21') ? 1.0 : .85) * (.88 + rnd() * .24), c === ' ' ? 1 : 0);
key(ev.enter, 1.1, 1);
[ev.openMail, ev.clickResult, ev.clickProject, ev.clickSend].forEach(click);
{ let e = 0; const n = Math.round(.5 * SR); for (let i = 0; i < n; i++) e += (rec.notif[i] || 0) ** 2; tempelkan(rec.notif, ev.notif - .02, .0135 / Math.sqrt(e / n), .12); } // tingkat sama untuk semua kandidat
const thud = (t, g) => { const n = noise(.3); put(t, .3, x => Math.sin(TAU * 170 * x) * Math.exp(-x * 40) * .8 + Math.sin(TAU * 2350 * x) * Math.exp(-x * 45) * .1 + n() * Math.exp(-x * 160) * .5, g, .3); };
for (const t of ev.scrolls.filter(t => t !== T('12', 1.2) && t < T('15', .3))) { // shot 15: satu usapan saja
  const n = noise(.05); const d = t >= T('15') ? .5 : .26; put(t, d, x => n() * Math.sin(Math.PI * Math.min(1, x / d) ** .7) ** 1.5, .16, -.1); }
{ const n = noise(.2); put(ev.sent - .05, .45, x => n() * Math.sin(Math.PI * x / .45) ** 2 * .5 * (1 + x * 2), .16); put(ev.sent + .1, .7, x => Math.sin(TAU * 784 * x) * Math.exp(-x * 7) * Math.min(1, x * 200), .06); }
// musik (edit/musik/LISENSI.md): dua lagu, dengan sunyi di antaranya
//   awal sampai koma            House 02, berhenti di koma
//   website terbuka sampai T20  lagu kedua, pilih lewat LAGU2=a|b|c; ketukan satu jatuh saat website muncul, lalu memudar menjelang T20
//   kalimat selesai diketik     House 02 lagi, tiga birama sebelum akor penutup yang jatuh di logo
const LOGO = tl.data.overlays.find(o => o.kind === 'brand').start;
const muat = f => new Float32Array(spawnSync('ffmpeg', ['-v', 'error', '-i', path.join(dir, `musik/${f}.mp3`), '-ac', '2', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 }).stdout.buffer.slice(0));
const musik = (lagu, t0, t1, src, g, masuk, keluar) => { for (let i = 0, a = Math.round(t0 * SR), n = Math.round((t1 - t0) * SR), b = Math.round(src * SR); i < n && a + i < N; i++) { const x = i / SR, v = g * Math.min(1, x / masuk) * Math.min(1, (n - i) / SR / keluar); L[a + i] += lagu[2 * (b + i)] * v; R[a + i] += lagu[2 * (b + i) + 1] * v; } };
const KEDUA = { a: ['the-boss', 23.98, .092, .6], b: ['majestic', 14.08, .112, .45], c: ['green-chair', 20.17, .086, .5] }[process.env.LAGU2 || 'c']; // berkas, mulai (dtk), tingkat, pudar (dtk)
const house = muat('house-02'), AKOR = 101.87, BIRAMA = 4 * 60 / 122.95;
musik(house, .12, tl.reply1.at(-1)[0] + .1, 15.42, .08, .02, .12);
musik(muat(KEDUA[0]), T('20') - 15.62, T('20') + .03, KEDUA[1], KEDUA[2], .015, KEDUA[3]);
{ const t = LOGO - 3 * BIRAMA - .02; if (t < tl.reply2b.at(-1)[0]) throw new Error('House masuk sebelum kalimat selesai'); musik(house, t, N / SR, AKOR - LOGO + t, .085, .02, .9); }
const buf = Buffer.alloc(44 + N * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(Math.tanh(L[i] * 3) * 22500), 44 + i * 4); buf.writeInt16LE(Math.round(Math.tanh(R[i] * 3) * 22500), 46 + i * 4); }
// kenyaringan media sosial (sekitar -16 LUFS); puncak klik dan ketikan ditahan limiter pada 192 kHz supaya tidak pecah setelah AAC
const m = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', '-', '-af', `aresample=192000,volume=${process.env.NAIK || 10.2}dB,alimiter=limit=.66:attack=2:release=60:level=0:latency=1,aresample=48000`, '-c:a', 'pcm_s16le', process.argv[2]], { input: buf, maxBuffer: 1 << 28 });
if (m.status) throw new Error(String(m.stderr)); console.log('audio', (N / SR).toFixed(3), 'dtk');
