// Data waktu bersama untuk gambar dan audio. Semua waktu dihitung relatif ke awal shot,
// jadi kalau sebuah shot digeser di shots.json, aksinya ikut bergeser.
export function makeTimeline(data) {
  const byId = Object.fromEntries(data.shots.map(s => [s.id, s]));
  const T = (id, dt = 0) => byId[id].start + dt;
  const fps = data.fps;
  const frames = Math.round(data.duration * fps);
  const f0 = s => Math.round(s.start * fps);
  const f1 = s => Math.min(frames, Math.round((s.start + s.duration) * fps)); // eksklusif
  const shotAtFrame = f => data.shots.find(s => f >= f0(s) && f < f1(s)) || data.shots.at(-1);

  // ketikan: [waktu, huruf]. jitter tetap (tanpa random)
  const J = [0, .012, -.01, .018, -.006, .009, -.014, .004];
  const type = (text, start, step) => [...text].map((c, i) => [start + i * step + J[i % 8] * step / .13, c]);
  const reply1 = [...'menarik,'].map((c, i) => [T('05', [-1.22, -1.05, -.86, -.72, -.5, -.33, -.14, .24][i]), c]);          // koma jatuh di 0,34 dtk shot 5
  const searchA = [...'nirma'].map((c, i) => [T('08', [.5, .62, .74, .9, .99][i]), c]);               // terdengar dan terlihat di shot 8
  const SEARCH = 'nirmala tata ruang', SEARCH_PRE = 10;          // shot 9 dibuka saat 10 huruf sudah ada
  const searchB = type(SEARCH.slice(SEARCH_PRE), T('09', .1), .13);
  const REST = ' kapan bisa meeting?', REST_PRE = 8;
  const reply2a = [...REST.slice(0, REST_PRE)].map((c, i) => [T('21', [.08, .22, .32, .47, .57, .69, .84, .95][i]), c]);
  const reply2b = type(REST.slice(REST_PRE), T('22', .05), .095);
  const work = type('oke siap dicatat', T('23', 3.7), .14);
  const ev = {
    notif: T('01', 1.4), openMail: T('02', .17), mugDown: T('03', 1.0),
    newTab: T('08', .22), enter: T('09', 1.25), results: T('09', 1.4), clickResult: T('09', 2.25),
    siteLoads: T('10', .3), clickProject: T('18', .95), clickSend: T('22', 1.65), sent: T('22', 1.85),
    mugBack: T('23', 2.55),
    scrolls: [T('12', .75), T('12', 1.2), T('15', .02), T('15', .4)],
    keys: [...reply1, ...searchA, ...searchB, ...reply2a, ...reply2b, ...work].sort((a, b) => a[0] - b[0]),
  };
  const count = (keys, t) => keys.filter(k => k[0] <= t).length;
  return { T, fps, frames, f0, f1, shotAtFrame, ev, reply1, searchA, searchB, reply2a, reply2b, work,
    SEARCH, SEARCH_PRE, REST, REST_PRE, count, data };
}
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = u => { u = clamp(u); return u * u * u * (10 - 15 * u + 6 * u * u); };
export const lerp = (a, b, u) => a + (b - a) * u;
// keyframe [t, nilai]; nilai angka atau array. Dua kunci di waktu yang sama = lompat (di balik cut).
export function track(keys, t) {
  if (t < keys[0][0]) return keys[0][1];
  for (let i = keys.length - 1; i >= 0; i--) if (t >= keys[i][0]) {
    if (i === keys.length - 1) return keys[i][1];
    const [t0, a] = keys[i], [t1, b] = keys[i + 1], u = ease((t - t0) / (t1 - t0));
    return Array.isArray(a) ? a.map((v, k) => lerp(v, b[k], u)) : lerp(a, b, u);
  }
}
