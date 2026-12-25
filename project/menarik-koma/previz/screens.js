// Semua layar digambar di canvas 1920x1080. Wireframe abu-abu; desain website final menyusul.
import { track, ease, clamp, lerp } from './timeline.js';
const W = 1920, H = 1080, INK = '#26282b', MID = '#70757b', LINE = '#d5d8db', BG = '#e8eaec', DARK = '#3b4046';
const F = '"Noto Sans", sans-serif';
let c;
const font = (px, w = 400) => { c.font = `${w} ${px}px ${F}`; };
const text = (s, x, y, px, col = INK, w = 400, al = 'left') => { font(px, w); c.fillStyle = col; c.textAlign = al; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); return c.measureText(s).width; };
const box = (x, y, w, h, col, r = 0, stroke) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (col) { c.fillStyle = col; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); } };
const poly = (p, col) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = col; c.fill(); };
const clip = (x, y, w, h, fn, r = 0) => { c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); fn(); c.restore(); };

function pointer(x, y, press = 0) {
  c.save(); c.translate(x, y); c.scale(2.1 - press * .3, 2.1 - press * .3);
  c.beginPath(); [[0, 0], [0, 17], [4, 13.5], [6.8, 20], [9.6, 18.8], [6.9, 12.5], [12, 12.3]].forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath();
  c.fillStyle = '#1c1d1f'; c.strokeStyle = '#fff'; c.lineWidth = 2.2; c.lineJoin = 'round'; c.stroke(); c.fill(); c.restore();
}
const pulse = (t, t0, d = .16) => { const u = (t - t0) / d + .5; return u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0; };

// "foto" abu-abu: ruang kantor perspektif sederhana
function photo(x, y, w, h, kind = 0) {
  clip(x, y, w, h, () => {
    c.save(); c.translate(x, y); c.scale(w / 160, h / 100);
    const tone = [['#cfd3d6', '#bcc1c5', '#a4a9ae'], ['#d6d6d2', '#c2c2bd', '#a9a9a3'], ['#c9ced3', '#b4bac0', '#979ea5']][kind % 3];
    c.fillStyle = tone[0]; c.fillRect(-1, -1, 162, 102);
    if (kind === 9) { // tim di lokasi
      c.fillStyle = tone[1]; c.fillRect(0, 66, 160, 40);
      for (let i = 0; i < 6; i++) { c.fillStyle = '#b3b8bd'; c.fillRect(8 + i * 28, 0, 3, 68); }
      c.fillRect(0, 20, 160, 3);
      [[34, 1], [58, 1.08], [82, .97], [105, 1.05], [128, 1]].forEach(([px, s], i) => {
        c.save(); c.translate(px, 96); c.scale(s, s);
        c.fillStyle = ['#6d747b', '#7f868d', '#5f666d', '#767d84', '#69707a'][i];
        c.beginPath(); c.roundRect(-9, -46, 18, 28, 6); c.fill(); c.fillStyle = '#50565c'; c.fillRect(-7, -20, 6, 24); c.fillRect(1, -20, 6, 24);
        c.fillStyle = '#a79f98'; c.beginPath(); c.arc(0, -53, 6, 0, 7); c.fill();
        c.fillStyle = '#eceef0'; c.beginPath(); c.arc(0, -54.5, 6.8, Math.PI, 0); c.fill(); c.fillRect(-8.5, -55, 17, 1.8); c.restore();
      });
    } else {
      poly([[0, 100], [160, 100], [112, 62], [48, 62]], tone[2]);             // lantai
      poly([[0, 0], [48, 26], [48, 62], [0, 100]], tone[1]);                   // dinding kiri
      poly([[0, 0], [160, 0], [112, 26], [48, 26]], '#e4e6e8');               // plafon
      poly([[160, 0], [112, 26], [112, 62], [160, 100]], '#dfe3e6');
      if (kind !== 4) for (let i = 0; i < 3; i++) { const a = i / 3 + .05, b = i / 3 + .28, X = u => 114 + 44 * u * u ** .2, yt = u => 32 - 24 * u ** 1.2, yb = u => 54 + 22 * u ** 1.2; poly([[X(a), yt(a)], [X(b), yt(b)], [X(b), yb(b)], [X(a), yb(a)]], '#f8fafb'); }
      const desk = (dx, dy, s, col = '#71787f') => { c.save(); c.translate(dx, dy); c.scale(s, s); poly([[-20, 0], [20, 0], [15, -7], [-15, -7]], '#f0f1f2'); c.fillStyle = '#8d949a'; c.fillRect(-19, 0, 2, 13); c.fillRect(17, 0, 2, 13); c.fillStyle = col; c.fillRect(-9, -16, 13, 9); c.beginPath(); c.roundRect(-6, 1, 12, 12, 3); c.fill(); c.restore(); };
      if (kind === 0 || kind === 3 || kind === 7) { desk(64, 66, .5); desk(92, 66, .5); desk(52, 76, .85); desk(98, 76, .85); if (kind !== 3) desk(76, 91, 1.2); }
      if (kind === 1 || kind === 6) { poly([[44, 84], [116, 84], [100, 70], [60, 70]], '#f2f2f0'); c.fillStyle = '#8a8a85'; c.fillRect(74, 84, 12, 12); for (let i = 0; i < 4; i++) { c.fillStyle = '#6f757b'; c.beginPath(); c.roundRect(50 + i * 17, 87, 11, 14, 3); c.fill(); c.beginPath(); c.roundRect(58 + i * 12, 62, 8, 8, 2); c.fill(); } c.fillStyle = '#5b6167'; c.fillRect(66, 34, 28, 16); }
      if (kind === 2 || kind === 5) { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { c.fillStyle = (i * 3 + j) % 4 ? '#8b9299' : '#eef0f1'; c.fillRect(52 + i * 14, 28 + j * 11, 12, 9); } c.fillStyle = '#626970'; c.beginPath(); c.roundRect(40, 74, 58, 18, 5); c.fill(); c.fillStyle = '#7b838a'; c.beginPath(); c.roundRect(36, 66, 66, 14, 5); c.fill(); }
      if (kind === 4 || kind === 8) { c.fillStyle = '#787f86'; c.fillRect(38, 64, 84, 24); c.fillStyle = '#f1f2f3'; c.fillRect(35, 60, 90, 5); for (let i = 0; i < 3; i++) { c.fillStyle = '#4e545a'; c.fillRect(55 + i * 24, 0, 1, 26); c.beginPath(); c.arc(55.5 + i * 24, 29, 5, Math.PI, 0); c.fill(); c.fillStyle = '#5a6168'; c.fillRect(50 + i * 24, 78, 10, 3); c.fillRect(54 + i * 24, 80, 2, 18); } }
      c.fillStyle = '#5f7566'; c.beginPath(); c.arc(28, 74, 8, 0, 7); c.arc(23, 66, 6, 0, 7); c.arc(33, 65, 6, 0, 7); c.fill(); c.fillStyle = '#eceeef'; c.fillRect(24, 81, 9, 11);
    }
    c.restore();
  }, 8);
}
function chrome(url, tab) {
  c.fillStyle = '#d3d7da'; c.fillRect(0, 0, W, 118);
  box(130, 14, 470, 50, '#f4f5f6', 12); text(tab, 160, 48, 24, DARK, 500);
  for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(36 + i * 28, 39, 8, 0, 7); c.fillStyle = '#a9afb4'; c.fill(); }
  c.fillStyle = '#f4f5f6'; c.fillRect(0, 60, W, 58); box(130, 67, 1660, 43, '#e2e5e7', 22); text(url, 160, 98, 25, DARK);
  text('‹', 38, 101, 42, MID); text('›', 80, 101, 42, '#b5babf');
}
function nav(active) {
  c.fillStyle = '#fff'; c.fillRect(0, 118, W, 92); c.fillStyle = LINE; c.fillRect(0, 209, W, 2);
  box(110, 143, 42, 42, DARK, 6); text('Nirmala Tata Ruang', 170, 176, 32, INK, 600);
  ['Layanan', 'Tentang', 'Klien', 'Proyek', 'Kontak'].forEach((s, i) => { const x = [1180, 1325, 1465, 1575, 1700][i]; text(s, x, 174, 27, s === active ? INK : MID, s === active ? 600 : 400); if (s === active) { font(27, 600); c.fillStyle = INK; c.fillRect(x, 190, c.measureText(s).width, 4); } });
}
// halaman web dengan sedikit scroll masuk yang berhenti
function page(active, off, body) {
  c.fillStyle = '#fafbfb'; c.fillRect(0, 0, W, H);
  c.save(); c.translate(0, off); body(); c.restore(); chrome('nirmalatataruang.id', 'Nirmala Tata Ruang'); nav(active);
}

export function drawHome() {
  c.fillStyle = '#fafbfb'; c.fillRect(0, 0, W, H);
  photo(110, 250, 1700, 560, 0);
  box(110, 400, 1240, 410, 'rgba(250,251,251,.96)', 6);
  text('Kantor yang enak', 160, 535, 120, INK, 600); text('dipakai bekerja.', 160, 665, 120, INK, 600);
  text('Desain dan bangun interior kantor', 160, 760, 62, DARK, 500);
  text('Yang kami kerjakan', 110, 900, 46, INK, 600);
  [2, 1, 4].forEach((k, i) => photo(110 + i * 580, 940, 540, 330, k));
  chrome('nirmalatataruang.id', 'Nirmala Tata Ruang'); nav('');
}
function mail(tl, t) {
  c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
  c.fillStyle = BG; c.fillRect(0, 0, W, 84); text('‹  Kotak masuk', 110, 56, 32, MID);
  text('Renovasi kantor, tim tetap bisa bekerja', 110, 208, 70, INK, 600);
  c.beginPath(); c.arc(152, 312, 42, 0, 7); c.fillStyle = '#8b9299'; c.fill(); text('N', 152, 328, 44, '#fff', 600, 'center');
  text('Nirmala Tata Ruang', 220, 302, 38, INK, 600); text('kepada saya', 220, 345, 29, MID); text('09.42', 1810, 302, 29, MID, 400, 'right');
  c.fillStyle = LINE; c.fillRect(110, 392, 1700, 2);
  ['Selamat pagi Pak, kami mendesain dan membangun interior kantor.', 'Kerjanya bisa bertahap, jadi tim Bapak tidak perlu pindah dulu.'].forEach((s, i) => text(s, 110, 482 + i * 76, 50, INK));
  ['Kalau Bapak sedang berencana menata ulang kantor, kami bisa datang untuk', 'mengukur ruangan dan mendengar kebutuhannya dulu. Setelah itu baru kami', 'kirim gambar awal dan perkiraan biayanya.'].forEach((s, i) => text(s, 110, 680 + i * 60, 38, '#54595e'));
  text('Salam,', 110, 900, 38, '#54595e'); text('Ratih', 110, 955, 38, '#54595e'); text('Nirmala Tata Ruang', 110, 1010, 38, INK, 600);
}
// Satu fungsi untuk shot 5, 20, 22: framing dijamin sama.
function reply(str, cur, ptr, press, sent = 0) {
  c.fillStyle = BG; c.fillRect(0, 0, W, H);
  c.fillStyle = '#fff'; c.fillRect(0, 0, W, 186);
  text('Ratih', 190, 62, 34, MID); text('Nirmala Tata Ruang', 190, 116, 38, MID, 600);
  box(120, 240, 1680, 730, '#fff', 18, LINE);
  text('↩', 180, 326, 42, MID); text('Nirmala Tata Ruang', 244, 324, 34, DARK, 500);
  c.fillStyle = LINE; c.fillRect(180, 362, 1560, 2);
  const w = text(str, 190, 530, 104, INK); if (cur) { c.fillStyle = INK; c.fillRect(190 + w + 8, 438, 6, 118); }
  box(180, 838, 230, 88, press ? '#23272b' : DARK, 44); text('Kirim', 295, 896, 40, '#fff', 600, 'center');
  for (let i = 0; i < 4; i++) box(460 + i * 70, 862, 40, 40, null, 8, '#a9afb4');
  if (sent > 0) { c.globalAlpha = sent; c.fillStyle = 'rgba(232,234,236,.82)'; c.fillRect(0, 186, W, H); box(660, 640 + 20 * (1 - sent), 600, 120, '#2c3034', 16); text('✓  Email terkirim', 960, 715 + 20 * (1 - sent), 46, '#fff', 500, 'center'); c.globalAlpha = 1; }
  if (ptr) pointer(ptr[0], ptr[1], press);
}
function signature() {
  c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
  text('kebutuhannya dulu. Setelah itu baru kami kirim gambar', 190, 90, 58, '#a3a8ad'); text('awal dan perkiraan biayanya.', 190, 178, 58, '#a3a8ad');
  text('Salam,', 190, 350, 62, MID); text('Ratih', 190, 440, 62, MID);
  c.fillStyle = LINE; c.fillRect(190, 520, 1540, 3);
  box(190, 600, 150, 150, DARK, 18); text('N', 265, 706, 92, '#fff', 600, 'center');
  text('Nirmala Tata Ruang', 390, 678, 104, INK, 600); text('Desain dan bangun interior kantor', 392, 748, 48, MID);
}
function search(tl, t) {
  const e = tl.ev, n = t < tl.T('09') ? tl.count(tl.searchA, t) : tl.SEARCH_PRE + tl.count(tl.searchB, t);
  const q = tl.SEARCH.slice(0, n);
  c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
  if (t < e.results) {
    chrome(t > e.enter ? 'memuat…' : 'Cari atau ketik alamat', 'Tab baru');
    box(260, 440, 1400, 150, '#fff', 75, '#9ba1a7'); c.beginPath(); c.arc(350, 508, 22, 0, 7); c.strokeStyle = MID; c.lineWidth = 6; c.stroke(); c.beginPath(); c.moveTo(366, 525); c.lineTo(384, 544); c.stroke();
    const w = text(q, 430, 540, 76, INK); if (t < e.enter) { c.fillStyle = INK; c.fillRect(434 + w, 474, 5, 84); }
  } else {
    chrome('Hasil pencarian', 'nirmala tata ruang');
    box(110, 160, 1180, 96, '#fff', 48, '#b9bec3'); text(q, 160, 224, 46, INK);
    const hov = t > e.clickResult - .3;
    box(90, 306, 1300, 290, hov ? '#f0f2f4' : '#fff', 14);
    box(120, 336, 60, 60, DARK, 10); text('N', 150, 381, 38, '#fff', 600, 'center'); text('nirmalatataruang.id', 200, 378, 34, MID);
    const w = text('Nirmala Tata Ruang', 120, 472, 66, '#2f4f78', 600); if (hov) { c.fillStyle = '#2f4f78'; c.fillRect(120, 484, w, 4); }
    text('Desain dan bangun interior kantor. Lihat layanan, tim, dan proyek kami.', 120, 552, 36, '#54595e');
    for (let i = 0; i < 2; i++) { const y = 690 + i * 200; box(120, y, 300, 22, '#d9dcdf', 6); box(120, y + 42, 760, 36, '#c5cace', 6); box(120, y + 98, 1120, 20, '#e1e4e6', 6); }
    const p = track([[e.results, [1180, 760]], [e.results + .2, [1180, 760]], [e.clickResult - .15, [520, 458]]], t);
    pointer(p[0], p[1], pulse(t, e.clickResult));
  }
}
const scrollIn = (tl, id, t, from = 260) => from * (1 - ease((t - tl.T(id, -.15)) / .55));

function layanan(tl, t) {
  page('Layanan', scrollIn(tl, '13', t), () => {
    text('Layanan', 110, 325, 76, INK, 600);
    [['Desain interior', 'Denah, gambar 3D, pilihan bahan', 0], ['Bangun dan renovasi', 'Dikerjakan bertahap per area', 2], ['Furnitur kantor', 'Dibuat sesuai ukuran ruangan', 1]].forEach(([a, b, k], i) => {
      const x = 110 + i * 580; photo(x, 385, 540, 400, k); text(a, x, 860, 50, INK, 600); text(b, x, 916, 33, MID);
    });
  });
}
function tentang(tl, t) {
  page('Tentang', scrollIn(tl, '14', t), () => {
    photo(110, 270, 1080, 720, 9);
    text('Berdiri sejak', 1260, 470, 54, MID); text('2011', 1252, 640, 184, INK, 600);
    text('Tim kami sendiri yang', 1260, 750, 42, '#54595e'); text('mengerjakan di lokasi.', 1260, 808, 42, '#54595e');
  });
}
function klien(tl, t) {
  page('Klien', scrollIn(tl, '16', t, 200), () => {
    text('Klien kami', 110, 318, 54, INK, 600);
    for (let i = 0; i < 6; i++) { const x = 110 + i * 288; box(x, 350, 260, 130, '#eef0f1', 10); c.fillStyle = '#6b7279';
      const cx = x + 62, cy = 415; c.beginPath(); if (i === 0) c.arc(cx, cy, 28, 0, 7); if (i === 1) c.rect(cx - 25, cy - 25, 50, 50); if (i === 2) { c.moveTo(cx, cy - 30); c.lineTo(cx + 30, cy + 24); c.lineTo(cx - 30, cy + 24); } if (i === 3) { c.moveTo(cx, cy - 32); c.lineTo(cx + 32, cy); c.lineTo(cx, cy + 32); c.lineTo(cx - 32, cy); } if (i === 4) c.arc(cx, cy, 28, 0, Math.PI); if (i === 5) { c.rect(cx - 28, cy - 28, 24, 56); c.rect(cx + 4, cy - 28, 24, 56); } c.fill();
      box(x + 108, 396, 120 - (i % 3) * 14, 18, '#8b9299', 4); box(x + 108, 424, 80, 12, '#b5babf', 4); }
    text('Sertifikat', 110, 578, 54, INK, 600);
    ['Badan Usaha', 'K3 Konstruksi'].forEach((s, i) => { const x = 110 + i * 330; box(x, 612, 300, 380, '#fff', 6, '#a9afb4'); box(x + 16, 628, 268, 348, null, 3, LINE); text('SERTIFIKAT', x + 150, 700, 30, DARK, 600, 'center'); text(s, x + 150, 752, 32, INK, 400, 'center'); box(x + 60, 790, 180, 10, LINE, 4); box(x + 80, 814, 140, 10, LINE, 4); c.beginPath(); c.arc(x + 150, 898, 38, 0, 7); c.fillStyle = '#8b9299'; c.fill(); });
    box(800, 540, 1010, 452, '#eef0f1', 14);
    text('“Dua lantai selesai sesuai jadwal.', 850, 640, 52, INK, 500); text('Tim kami tetap masuk seperti biasa.”', 850, 712, 52, INK, 500);
    c.beginPath(); c.arc(905, 868, 54, 0, 7); c.fillStyle = '#8b9299'; c.fill(); c.beginPath(); c.arc(905, 855, 19, 0, 7); c.closePath(); c.moveTo(871, 912); c.arc(905, 912, 34, Math.PI, 0); c.fillStyle = '#d5d8db'; c.fill();
    text('Dimas Pratomo', 990, 862, 46, INK, 600); text('Manajer Operasional', 990, 914, 38, MID);
  });
}
function proyek(tl, t) {
  const kinds = [3, 1, 5, 4, 7, 6], names = ['Kantor dua lantai', 'Ruang rapat', 'Area tamu', 'Pantry', 'Ruang kerja bersama', 'Ruang direksi'];
  const R = i => [110 + (i % 3) * 580, 350 + Math.floor(i / 3) * 360, 540, 270];
  page('Proyek', scrollIn(tl, '18', t), () => { text('Proyek', 110, 315, 64, INK, 600); kinds.forEach((k, i) => { photo(...R(i), k); text(names[i], R(i)[0], R(i)[1] + 312, 32, DARK, 500); }); });
  const e = tl.ev.clickProject, u = ease((t - e - .05) / .45), r = R(4);
  if (u > 0) { photo(lerp(r[0], 0, u), lerp(r[1], 0, u), lerp(r[2], W, u), lerp(r[3], H, u), 7); if (u > .98) { box(0, 960, W, 120, 'rgba(38,40,43,.72)'); text('Ruang kerja bersama, selesai 2025', 110, 1036, 44, '#fff', 500); } }
  else { const p = track([[tl.T('18'), [1500, 900]], [tl.T('18', .35), [1500, 900]], [e - .1, [960, 850]]], t); pointer(p[0], p[1], pulse(t, e)); }
}

export function drawScreen(ctx, tl, id, t) {
  c = ctx; c.save(); c.setTransform(ctx.canvas.width / W, 0, 0, ctx.canvas.height / H, 0, 0);
  if (id === 'home') { const u = clamp((t - tl.ev.siteLoads) / .2); drawHome(); }
  if (id === '02') mail(tl, t);
  if (id === '05') { // kursor padat saat mengetik, lalu dua kedipan
    const d = t - tl.reply1.at(-1)[0], off = (d > .38 && d < .74) || (d > 1.1 && d < 1.46);
    reply('menarik,'.slice(0, tl.count(tl.reply1, t)), !off);
  }
  if (id === '07') signature();
  if (id === '09') search(tl, t);
  if (id === '13') layanan(tl, t); if (id === '14') tentang(tl, t); if (id === '16') klien(tl, t); if (id === '18') proyek(tl, t);
  if (id === '20') { const d = t - tl.T('20'); reply('menarik,', !(d > .3 && d < .66)); }
  if (id === '22') {
    const e = tl.ev, n = tl.REST_PRE + tl.count(tl.reply2b, t), p = track([[tl.T('22'), [1500, 760]], [tl.T('22', 1.15), [1500, 760]], [e.clickSend - .1, [330, 890]]], t);
    reply('menarik,' + tl.REST.slice(0, n), t < e.clickSend, t > tl.T('22', 1.1) ? p : null, pulse(t, e.clickSend), ease((t - e.sent) / .2));
  }
  c.restore();
}
