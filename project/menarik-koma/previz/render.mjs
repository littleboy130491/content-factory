// node render.mjs           semua hasil akhir
// node render.mjs --draft   animatic 640x360 saja → animatic-draft.mp4
// node render.mjs --only=03,17   clip dan frame untuk shot itu saja
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync, execFile } from 'node:child_process'; import { promisify } from 'node:util'; import { serve, open, save, DIR } from './browser.mjs'; import { makeTimeline } from './timeline.js';
const arg = n => process.argv.find(a => a.startsWith('--' + n)), draft = !!arg('draft'), only = arg('only')?.split('=')[1].split(',');
const data = JSON.parse(fs.readFileSync(path.join(DIR, 'shots.json'))), tl = makeTimeline(data), [w, h] = draft ? [640, 360] : [1280, 720], P = 3, CLIP = 3 * tl.fps;
const tmp = path.join(DIR, '.tmp', 'render'), A = path.join(tmp, 'anim'), C = path.join(tmp, 'clean'); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(A, { recursive: true }); fs.mkdirSync(C, { recursive: true });
const run = promisify(execFile);
const n5 = f => String(f).padStart(5, '0'), ff = a => execFileSync('ffmpeg', ['-y', '-v', 'error', ...a], { stdio: 'inherit' });
const live = data.shots.filter(s => s.setup !== 'F' && (!only || only.includes(s.id)));
const hasText = f => data.overlays.some(o => f / tl.fps >= o.start && f / tl.fps < o.end);
const inClip = f => { const s = live.find(s => f >= tl.f0(s) && f < tl.f1(s)); return s && f < tl.f0(s) + CLIP; };
const frames = Array.from({ length: tl.frames }, (_, f) => f).filter(f => !only || inClip(f));
const srv = await serve(), port = srv.address().port, t0 = Date.now();
await Promise.all(Array.from({ length: P }, async (_, k) => {
  const { b, p } = await open(port), grab = (f, o, ...r) => p.evaluate((f, o, r) => grab(f, o, ...r), f, o, r);
  for (const f of frames.slice(Math.floor(frames.length * k / P), Math.floor(frames.length * (k + 1) / P))) {
    const clean = !draft && inClip(f), text = hasText(f);
    if (clean) save(path.join(C, n5(f) + '.jpg'), await grab(f, { w, h, text: false }, 'image/jpeg', .97));
    if (!only) { const a = path.join(A, n5(f) + '.jpg'); clean && !text ? fs.linkSync(path.join(C, n5(f) + '.jpg'), a) : save(a, await grab(f, { w, h, text: true }, 'image/jpeg', .97)); }
  }
  await b.close();
}));
console.log('frame', frames.length, ((Date.now() - t0) / 1000).toFixed(1), 'dtk');
const X = ['-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart'];
if (!only) {
  const wav = path.join(tmp, 'a.wav'); execFileSync('node', [path.join(DIR, 'audio.mjs'), wav], { stdio: 'inherit' });
  ff(['-framerate', `${tl.fps}`, '-i', path.join(A, '%05d.jpg'), '-i', wav, ...X, '-c:a', 'aac', '-b:a', '192k', '-t', `${tl.frames / tl.fps}`, path.join(DIR, draft ? 'animatic-draft.mp4' : 'animatic.mp4')]);
}
if (!draft) {
  for (const d of ['clips', 'frames']) fs.mkdirSync(path.join(DIR, d), { recursive: true });
  // klip dan frame diam: dua proses sejajar; ffmpeg asinkron supaya Chrome tetap jalan
  await Promise.all([0, 1].map(async k => {
    const { b, p } = await open(port);
    for (const s of live.filter((_, i) => i % 2 === k)) {
      const a = tl.f0(s), z = tl.f1(s) - 1, n = Math.min(CLIP, z - a + 1);
      const clip = run('ffmpeg', ['-y', '-v', 'error', '-framerate', `${tl.fps}`, '-start_number', `${a}`, '-i', path.join(C, '%05d.jpg'), '-frames:v', `${n}`, ...X, '-an', path.join(DIR, 'clips', `shot-${s.id}.mp4`)]);
      const still = async (f, nm) => save(path.join(DIR, 'frames', `shot-${s.id}-${nm}.png`), await p.evaluate(f => grab(f, { w: 1920, h: 1080, text: false }, 'image/png'), f));
      await still(a, 'first'); await still(z, 'last'); if (n < z - a + 1) await still(a + n - 1, 'clip-last'); await clip;
    }
    await b.close();
  }));
  const { b, p } = await open(port);
  const items = data.shots.map(s => ({ f: Math.floor((tl.f0(s) + tl.f1(s) - 1) / 2), label: `${s.id} · ${s.setup} · ${s.start.toFixed(1).replace('.', ',')}–${(s.start + s.duration).toFixed(1).replace('.', ',')} dtk` }));
  save(path.join(DIR, 'sheet.jpg'), await p.evaluate(i => sheet(i, 5, 480, true), items)); await b.close();
}
srv.close(); fs.rmSync(tmp, { recursive: true, force: true }); console.log('selesai', ((Date.now() - t0) / 1000).toFixed(1), 'dtk');
