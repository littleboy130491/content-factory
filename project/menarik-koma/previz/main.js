import { createScene } from './scene.js';
import { drawScreen } from './screens.js';
import { ease } from './timeline.js';
const data = await (await fetch('shots.json')).json();
await document.fonts.load('40px "Noto Sans"'); await document.fonts.load('600 40px "Noto Sans"');
const gl = document.createElement('canvas'), out = document.getElementById('out'), ctx = out.getContext('2d');
const S = createScene(data, gl), tl = S.tl;
function overlay(t, W, H) {
  for (const o of data.overlays) {
    const fi = .35, a = ease((t - o.start) / fi) * (o.end >= data.duration ? 1 : ease((o.end - t) / fi)); if (t < o.start || t >= o.end || a <= 0) continue;
    ctx.save(); ctx.scale(W / 1920, H / 1080); ctx.globalAlpha = a; ctx.textAlign = o.align || 'center'; ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 2 * W / 1920;
    const y = { pov: 960, judul: 960, closing: 900, brand: 900 }[o.kind], px = { pov: 62, judul: 124, closing: 56, brand: 92 }[o.kind]; ctx.font = `400 ${px}px "Noto Serif", serif`; const rows = o.text.split('\n'), put = () => rows.forEach((s, i) => ctx.fillText(s, o.x ?? 960, (o.y ?? y) + i * px * 1.35)); put(); ctx.shadowBlur = 5; put(); ctx.restore();
  }
}
// f = nomor frame. Waktu selalu f / fps, tidak pernah dari jam.
function seekFrame(f, { w = 1280, h = 720, text = true } = {}) {
  const shot = tl.shotAtFrame(f), t = Math.max(f / tl.fps, shot.start); if (out.width !== w) { out.width = w; out.height = h; }
  if (shot.setup === 'F') drawScreen(ctx, tl, shot.id, t); else { S.render3d(shot, t, w, h); ctx.drawImage(gl, 0, 0); }
  if (text) overlay(t, w, h); return shot;
}
const seek = (t, o) => seekFrame(Math.min(tl.frames - 1, Math.max(0, Math.round(t * tl.fps))), o);
Object.assign(window, { S, tl, seek, seekFrame, grab: (f, o, type = 'image/jpeg', q = .95) => { seekFrame(f, o); return out.toDataURL(type, q); } });
// lembar kontak: items = [{f, label}]
window.sheet = (items, cols, cw = 480, text = true) => {
  const ch = cw * 9 / 16, lb = 40, s = document.createElement('canvas'); s.width = cols * (cw + 12) + 12; s.height = Math.ceil(items.length / cols) * (ch + lb + 10) + 12; const c = s.getContext('2d'); c.fillStyle = '#1d1f21'; c.fillRect(0, 0, s.width, s.height);
  items.forEach(({ f, label }, i) => { const x = 12 + (i % cols) * (cw + 12), y = 12 + Math.floor(i / cols) * (ch + lb + 10); seekFrame(f, { w: 1280, h: 720, text }); c.imageSmoothingQuality = 'high'; c.drawImage(out, x, y, cw, ch); c.fillStyle = '#f0f0ee'; c.font = '600 21px "Noto Sans"'; c.fillText(label, x + 2, y + ch + 27); });
  return s.toDataURL('image/jpeg', .9);
};
if (!location.search.includes('render')) { // pratinjau manual
  const r = document.getElementById('r'), l = document.getElementById('l'), b = document.getElementById('b'); r.max = tl.frames - 1; document.getElementById('ui').hidden = false; let run = 0;
  const show = () => { const s = seekFrame(+r.value); l.textContent = `shot ${s.id} · setup ${s.setup} · ${(r.value / tl.fps).toFixed(2)} dtk`; };
  r.oninput = show; b.onclick = () => { run = !run; b.textContent = run ? 'Stop' : 'Putar'; const t0 = performance.now() - r.value / tl.fps * 1000; const step = n => { if (!run) return; r.value = Math.floor((n - t0) / 1000 * tl.fps); show(); if (+r.value >= tl.frames - 1) { b.click(); return; } requestAnimationFrame(step); }; requestAnimationFrame(step); }; show();
}
window.ready = true;
