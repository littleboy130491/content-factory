// Satu sumber waktu untuk layar, suara, dan potongan. node edit/waktu.mjs menulis edit/waktu.json untuk susun.py
import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
export const FPS = 24, DURASI = 30;
// GESER: shot 02-06 dimajukan 11 frame (shot 1 dipotong sebelum ia mengernyit); waktunya diberikan ke website di shot 07
export const GESER = 11 / 24;
// Potongan 20: shot 03 (tangan mengklik) dihapus; shot 01 +13 frame, email diklik dan terbuka di layar pada akhir shot 02
export const SHOT = [['01', 0], ['02', 84 / 24], ['04', 6 - GESER], ['05', 12.1 - GESER], ['06', 13.2 - GESER], ['07', 15.7 - GESER], ['08', 19.125], ['09', 21.1], ['10', 23.8]];
export const batas = id => { const i = SHOT.findIndex(s => s[0] === id); return [Math.round(SHOT[i][1] * FPS), Math.round((SHOT[i + 1]?.[1] ?? DURASI) * FPS)]; };
const irama = (t, d) => d.reduce((a, x) => (a.push(a.at(-1) + x), a), [t]);
export const evLayar = { // waktu asli untuk insert 02, 04, 06; lihat ev di bawah
  notif: 1.58, jatuh: 2.88, // notifikasi bunyi saat buku berputar, ia melirik (1,9), buku rebah di meja (frame 70)
  buka: 5.87, balas: 9.45,
  ketik: irama(10.0, [.15, .11, .16, .1, .13, .12, .26]), // Menarik,
  cari: irama(13.32, [.09, .11, .07, .12, .08, .1, .09]), // nisolusi, setelah "fur"
  enter: 14.24, hasil: 14.36, klikHasil: 15.5,
  gulir: [[16.1, 510], [16.95, 385], [17.7, 505]],
  hapus: irama(21.4, [.13, .075, .07, .07, .065, .07, .07]), lapor: 22.82,
  teks: [24.05, 27.9], logo: 27.92,
};
const m = x => Array.isArray(x) ? x.map(m) : x - GESER;
export const ev = { ...evLayar, ...Object.fromEntries(['buka', 'balas', 'ketik', 'cari', 'enter', 'hasil', 'klikHasil'].map(k => [k, m(evLayar[k])])) };
export const hitung = (a, t) => a.filter(x => x <= t).length;
if (process.argv[1] === fileURLToPath(import.meta.url)) fs.writeFileSync(new URL('waktu.json', import.meta.url), JSON.stringify({ fps: FPS, durasi: DURASI, shot: SHOT.map(s => [s[0], ...batas(s[0])]), ev }, null, 1));
