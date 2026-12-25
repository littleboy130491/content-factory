// Audio sementara, disintesis lokal. node audio.mjs keluaran.wav
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { makeTimeline } from './timeline.js';
const dir = path.dirname(fileURLToPath(import.meta.url)), tl = makeTimeline(JSON.parse(fs.readFileSync(path.join(dir, 'shots.json')))), { ev, T } = tl;
const SR = 48000, N = Math.round(tl.frames / tl.fps * SR), L = new Float32Array(N), R = new Float32Array(N), TAU = 2 * Math.PI;
let sd = 20261225; const rnd = () => { sd = (sd + 0x6D2B79F5) | 0; let t = Math.imul(sd ^ sd >>> 15, 1 | sd); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const put = (t0, d, fn, g = 1, pan = 0) => { const a = Math.round(t0 * SR), n = Math.round(d * SR); for (let i = 0; i < n && a + i < N; i++) if (a + i >= 0) { const v = fn(i / SR) * g; L[a + i] += v * (1 - Math.max(0, pan)); R[a + i] += v * (1 + Math.min(0, pan)); } };
// suara ruangan
for (const ch of [L, R]) { let a = 0, b = 0; for (let i = 0; i < N; i++) { const w = rnd() * 2 - 1; a += .012 * (w - a); b += .15 * (w - b); ch[i] += a * .12 + b * .009 + Math.sin(TAU * 100 * i / SR) * .0006; } }
const noise = f => { let y = 0, z = 0; return () => { const w = rnd() * 2 - 1; y += f * (w - y); z += .02 * (y - z); return y - z; }; };
const key = (t, g = 1, heavy = 0) => { const n = noise(.35 + rnd() * .2), f = 150 + rnd() * 50, p = (rnd() - .5) * .5; put(t, .05, x => n() * Math.exp(-x * 210) * .5 + Math.sin(TAU * f * x) * Math.exp(-x * 95) * (.16 + heavy * .15), .95 * g, p); };
const click = t => { for (const [d, g] of [[0, 1], [.07, .55]]) { const n = noise(.7); put(t + d, .02, x => n() * Math.exp(-x * 520) + Math.sin(TAU * 1900 * x) * Math.exp(-x * 600) * .3, .8 * g); } };
for (const [t, c] of ev.keys) key(t, (t >= T('08') && t < T('10') ? .62 : t >= T('23') ? .28 : t >= T('21') ? 1.0 : .85) * (.88 + rnd() * .24), c === ' ' ? 1 : 0);
key(ev.newTab, .9, 1); key(ev.enter, 1.1, 1);
[ev.openMail, ev.clickResult, ev.clickProject, ev.clickSend].forEach(click);
[[0, 659.3], [.13, 987.8]].forEach(([d, f]) => put(ev.notif + d, .9, x => (Math.sin(TAU * f * x) + .25 * Math.sin(TAU * 2 * f * x)) * Math.min(1, x * 300) * Math.exp(-x * 6), .11, .15));
const thud = (t, g) => { const n = noise(.3); put(t, .3, x => Math.sin(TAU * 170 * x) * Math.exp(-x * 40) * .8 + Math.sin(TAU * 2350 * x) * Math.exp(-x * 45) * .1 + n() * Math.exp(-x * 160) * .5, g, .3); }; thud(ev.mugDown, .26); thud(ev.mugBack, .15);
for (const t of ev.scrolls) { const n = noise(.12); put(t, .26, x => n() * Math.sin(Math.PI * Math.min(1, x / .26)) ** 1.5, .28, -.1); }
{ const n = noise(.2); put(ev.sent - .05, .45, x => n() * Math.sin(Math.PI * x / .45) ** 2 * .5 * (1 + x * 2), .16); put(ev.sent + .1, .7, x => Math.sin(TAU * 784 * x) * Math.exp(-x * 7) * Math.min(1, x * 200), .06); }
// pad: nada panjang yang naik pelan; berhenti seketika (5 ms) di awal shot 20
const pad = (t0, t1, notes, g, atk, rel) => notes.forEach((f, k) => [-.05, .04].forEach((cents, j) => { const ff = f * (1 + cents / 100), ph = rnd() * TAU; put(t0, t1 - t0, x => (Math.sin(TAU * ff * x + ph) + .22 * Math.sin(TAU * 2 * ff * x + ph)) * Math.min(1, x / atk) ** 2 * Math.min(1, (t1 - t0 - x) / rel) * (.85 + .15 * Math.sin(TAU * .23 * x + k)), g / notes.length, j ? .35 : -.35); }));
const stop = T('20');
pad(ev.siteLoads, stop, [130.8, 196, 293.7], 0.042, 2.2, .005); pad(T('13'), stop, [329.6, 392], .026, 1.0, .005); pad(T('16'), stop, [493.9], .011, 1.2, .005);
const end = tl.frames / tl.fps; pad(T('23', .1), end, [130.8, 196, 329.6, 493.9], .05, 1.6, 1.1);
const buf = Buffer.alloc(44 + N * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(Math.tanh(L[i] * 1.6) * 32000), 44 + i * 4); buf.writeInt16LE(Math.round(Math.tanh(R[i] * 1.6) * 32000), 46 + i * 4); }
fs.writeFileSync(process.argv[2], buf); console.log('audio', (N / SR).toFixed(3), 'dtk');
