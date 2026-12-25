import * as THREE from 'three';
import { makeTimeline, track, ease, clamp, lerp } from './timeline.js';
import { drawScreen } from './screens.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), D2R = Math.PI / 180;
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .85, metalness: 0, ...o });
const M = { wall: mat('#c9c7c2'), wall2: mat('#bdbbb6'), back: mat('#8b8d8e'), floor: mat('#8d8983'), ceil: mat('#d8d7d3'), wood: mat('#a3978a'), woodD: mat('#857a6e'), white: mat('#dcdbd7'),
  dark: mat('#3a3c3f'), mid: mat('#74777a'), metal: mat('#a4a8ab', { roughness: .5 }), key: mat('#2c2e31'), shirt: mat('#8fb4d9'), shirtD: mat('#7ea4ca'), skin: mat('#b4aca3'), hair: mat('#35322f'),
  pants: mat('#4b4f56'), shoe: mat('#2e2c2a'), mug: mat('#e6e3dc', { roughness: .4 }), leaf: mat('#66806a'), eye: mat('#f4f4f2', { roughness: .4 }), iris: mat('#1d1a18', { roughness: .3 }), lip: mat('#6d504a'), brow: mat('#2b2724') };
const mesh = (g, m, p, parent, cast = true) => { const o = new THREE.Mesh(g, m); if (p) o.position.set(...p); o.castShadow = cast; o.receiveShadow = true; parent.add(o); return o; };
const box = (w, h, d, m, p, parent, cast) => mesh(new THREE.BoxGeometry(w, h, d), m, p, parent, cast);
const cyl = (r1, r2, h, m, p, parent, s = 24) => mesh(new THREE.CylinderGeometry(r1, r2, h, s), m, p, parent);
const sph = (r, m, p, parent, s = 24) => mesh(new THREE.SphereGeometry(r, s, s * .7 | 0), m, p, parent);
const UP = V(0, 1, 0);
// batang di antara dua titik, panjang asli geometri = 1
const limb = (r0, r1, m, parent) => { const g = new THREE.CylinderGeometry(r1, r0, 1, 20); g.translate(0, .5, 0); return mesh(g, m, null, parent); };
const span = (o, a, b) => { const d = b.clone().sub(a), l = d.length(); o.position.copy(a); o.quaternion.setFromUnitVectors(UP, d.divideScalar(l)); o.scale.set(1, l, 1); };
function loft(rings, n = 32, p = 2.5) { // rings: [y, setengah lebar, setengah tebal, z]
  const pos = [], idx = [];
  for (const [y, a, b, z = 0] of rings) for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); pos.push(a * Math.sign(c) * Math.abs(c) ** (2 / p), y, z + b * Math.sign(s) * Math.abs(s) ** (2 / p)); }
  for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < n; i++) { const a = r * n + i, b = r * n + (i + 1) % n; idx.push(a, a + n, b, b, a + n, b + n); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const DESK = .72, KEYTOP = DESK + .02, MUG0 = [.36, DESK + .0475, .42];

function buildRoom(S) {
  // ruang 6 x 5 x 2,8 m; tokoh di titik nol, jendela di +x (kiri tokoh)
  const X0 = -2.7, X1 = 3.3, Z0 = -1.6, Z1 = 3.4, H = 2.8, cx = .3, cz = .9;
  box(6, .1, 5, M.floor, [cx, -.05, cz], S); box(6.8, .1, 5.6, M.ceil, [cx, H + .05, cz], S);
  box(6.2, H, .1, M.back, [cx, H / 2, Z0 - .05], S); box(6.2, H, .1, M.wall, [cx, H / 2, Z1 + .05], S); box(.1, H, 5, M.wall2, [X0 - .05, H / 2, cz], S);
  const wz0 = -1.25, wz1 = 2.35, wy0 = .75, wy1 = 2.45, wx = X1 + .06, wt = .12;
  box(wt, wy0, 5, M.wall, [wx, wy0 / 2, cz], S); box(wt, H - wy1, 5, M.wall, [wx, (H + wy1) / 2, cz], S);
  box(wt, H, wz0 - Z0, M.wall, [wx, H / 2, (wz0 + Z0) / 2], S); box(wt, H, Z1 - wz1, M.wall, [wx, H / 2, (Z1 + wz1) / 2], S);
  for (const z of [wz0, -.05, 1.15, wz1]) box(.06, wy1 - wy0, .05, M.white, [X1 + .03, (wy0 + wy1) / 2, z], S, false);
  for (const y of [wy0, wy1]) box(.06, .05, wz1 - wz0, M.white, [X1 + .03, y, (wz0 + wz1) / 2], S, false);
  box(.16, .03, wz1 - wz0 + .1, M.white, [X1 - .06, wy0, (wz0 + wz1) / 2], S);
  // tirai di ujung belakang jendela: dinding belakang jadi tenang dan gelap untuk teks penutup
  { const n = 60, pts = []; for (let i = 0; i <= n; i++) pts.push([X1 - .07 + .025 * Math.sin(i * 1.15), wz0 - .1 + i / n * 1.05]); const g = new THREE.BufferGeometry(), v = [], id = []; pts.forEach(([x, z]) => v.push(x, .3, z, x, 2.6, z)); for (let i = 0; i < n; i++) id.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(id); g.computeVertexNormals(); const cm = mat('#cfd1d0', { side: THREE.DoubleSide, emissive: '#cfd6da', emissiveIntensity: .16 }); cm.shadowSide = THREE.DoubleSide; mesh(g, cm, null, S); }
  // pelat penahan cahaya di luar dinding jendela (hanya bayangan)
  const nc = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  for (const [h, y, l, z] of [[1.5, wy1 + .75, 8, cz], [wy0 + .5, (wy0 - .5) / 2, 8, cz], [4, 1.5, 2, wz0 - 1], [4, 1.5, 2, wz1 + 1]]) box(.05, h, l, nc, [X1 + .1, y, z], S);
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(9, 5), new THREE.MeshBasicMaterial({ color: '#eef4f8', toneMapped: false })); sky.position.set(X1 + 1.2, 1.6, .5); sky.rotation.y = -Math.PI / 2; S.add(sky);
  for (const [x, z, l, w] of [[cx, Z0 + .01, 6, .02], [cx, Z1 - .01, 6, .02]]) box(l, .09, w, M.white, [x, .045, z], S);
  box(.02, .09, 5, M.white, [X0 + .01, .045, cz], S);
  // pintu di dinding belakang
  box(1.0, 2.14, .05, M.white, [-1.85, 1.07, Z0 + .02], S); box(.88, 2.05, .05, M.woodD, [-1.85, 1.025, Z0 + .035], S); box(.12, .02, .05, M.metal, [-1.52, 1.0, Z0 + .09], S);
  // rak di dinding belakang
  const sh = new THREE.Group(); sh.position.set(-.99, 0, Z0 + .16); sh.scale.x = .62; S.add(sh);
  for (const x of [-.5, .5]) box(.03, 2.1, .3, M.wood, [x, 1.05, 0], sh);
  for (const y of [.08, .5, .92, 1.34, 1.76, 2.09]) box(1.0, .025, .3, M.wood, [0, y, 0], sh);
  const bk = [M.mid, M.white, M.woodD, M.dark, M.shirtD];
  [[.92, -.42, 7], [1.34, .05, 7], [.5, -.42, 9], [.08, 0, 8]].forEach(([y, x, n], r) => { for (let i = 0; i < n; i++) { const h = .22 + ((i * 7 + r * 3) % 5) * .018; box(.034, h, .2, bk[(i * 3 + r) % 5], [x + i * .042, y + .013 + h / 2, 0], sh); } });
  box(.24, .16, .2, M.white, [.28, 1.013, 0], sh); cyl(.05, .04, .16, M.mid, [-.28, 1.43, 0], sh); box(.3, .2, .22, M.woodD, [-.25, .19, 0], sh);
  // papan dan lemari kiri
  box(.42, 1.05, 1.2, M.white, [X0 + .22, .525, -.35], S); for (const z of [-.65, -.05]) box(.02, .9, .55, M.wall, [X0 + .44, .55, z], S);
  box(.2, .28, .24, M.mid, [X0 + .24, 1.19, -.6], S); cyl(.06, .05, .2, M.woodD, [X0 + .24, 1.15, -.1], S);
  box(.025, .8, 1.1, M.dark, [X0 + .02, 1.65, .95], S); box(.03, .74, 1.04, M.white, [X0 + .022, 1.65, .95], S);
  for (let i = 0; i < 5; i++) box(.034, .16, .13, i % 2 ? M.wall2 : M.shirtD, [X0 + .025, 1.8 - (i % 2) * .26, .6 + i * .17], S);
  // tanaman di pojok belakang dekat jendela
  const pl = new THREE.Group(); pl.position.set(2.82, 0, -1.15); pl.scale.setScalar(.85); S.add(pl); cyl(.17, .13, .34, M.white, [0, .17, 0], pl);
  for (let i = 0; i < 13; i++) { const a = i * 2.4, r = .1 + (i % 4) * .07, h = .65 + (i * .37 % 1) * .8; const st = limb(.008, .006, M.woodD, pl); span(st, V(0, .33, 0), V(Math.cos(a) * r, h, Math.sin(a) * r)); const lf = sph(.13, M.leaf, [Math.cos(a) * r * 1.3, h, Math.sin(a) * r * 1.3], pl, 12); lf.scale.set(1, .28, .55); lf.rotation.set(.5 * Math.sin(a), a, .5); }
}

function buildDesk(S, tl) {
  box(1.55, .03, .72, M.wood, [0, DESK - .015, .58], S);
  for (const x of [-.72, .72]) for (const z of [.26, .9]) box(.045, DESK - .03, .045, M.dark, [x, (DESK - .03) / 2, z], S);
  box(1.4, .3, .02, M.woodD, [0, DESK - .19, .88], S);
  // laptop
  const L = new THREE.Group(); L.position.set(0, DESK, 0); S.add(L);
  box(.32, .016, .228, M.metal, [0, .009, .469], L); box(.10, .001, .068, mat('#8b8f93', { roughness: .4 }), [0, .0178, .4], L);
  box(.286, .001, .104, mat('#7d8184'), [0, .0176, .507], L);
  const kg = new THREE.BoxGeometry(.0165, .003, .0165), ks = new THREE.InstancedMesh(kg, M.key, 60), m4 = new THREE.Matrix4(); let k = 0;
  for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) ks.setMatrixAt(k++, m4.makeTranslation(.13 - i * .02, .0195, .55 - r * .02));
  for (const x of [.11, .085, -.085, -.11]) ks.setMatrixAt(k++, m4.makeTranslation(x, .0195, .47)); ks.receiveShadow = true; L.add(ks); box(.13, .003, .0165, M.key, [0, .0195, .47], L);
  const lid = new THREE.Group(); lid.position.set(0, .017, .585); lid.rotation.x = 17 * D2R; L.add(lid);
  box(.32, .205, .007, M.metal, [0, .103, .004], lid); box(.312, .197, .002, M.dark, [0, .103, -.0005], lid, false);
  const cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16;
  drawScreen(cv.getContext('2d'), tl, 'home', 1e9);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.302, .17), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.set(0, .107, -.002); scr.rotation.y = Math.PI; lid.add(scr);
  // buku catatan, pulpen, kabel charger
  const nb = new THREE.Group(); nb.position.set(-.45, DESK, .45); nb.rotation.y = .16; S.add(nb);
  box(.31, .012, .21, M.dark, [0, .006, 0], nb); for (const x of [-.075, .075]) box(.142, .006, .2, M.white, [x, .013, 0], nb); for (let i = 0; i < 6; i++) box(.1, .0008, .003, M.mid, [.072, .0167, .07 - i * .024], nb, false);
  const pen = cyl(.004, .004, .14, M.dark, [-.075, .021, .01], nb, 8); pen.rotation.set(Math.PI / 2, 0, .5);
  const curve = new THREE.CatmullRomCurve3([V(.16, DESK + .008, .55), V(.2, DESK + .005, .555), V(.29, DESK + .004, .6), V(.35, DESK + .004, .7), V(.46, DESK + .004, .74), V(.5, DESK + .004, .85), V(.51, DESK - .01, .95), V(.51, DESK - .2, .96), V(.5, .02, 1.0)]);
  mesh(new THREE.TubeGeometry(curve, 80, .0028, 8), M.white, null, S);
  const mug = new THREE.Group(); S.add(mug);
  const mg = new THREE.LatheGeometry([[0, -.0475], [.034, -.0475], [.038, -.042], [.039, .0475], [.0355, .0475], [.0345, -.038], [0, -.038]].map(([x, y]) => new THREE.Vector2(x, y)), 36); mesh(mg, M.mug, null, mug);
  const cf = mesh(new THREE.CircleGeometry(.035, 28), mat('#43352c'), [0, .022, 0], mug, false); cf.rotation.x = -Math.PI / 2;
  const hd = mesh(new THREE.TorusGeometry(.024, .0055, 10, 24, Math.PI * 1.15), M.mug, [-.036, 0, 0], mug); hd.rotation.z = Math.PI / 2 - .23; 
  // kursi
  const ch = new THREE.Group(); S.add(ch);
  box(.48, .07, .46, M.dark, [0, .425, -.0], ch); cyl(.025, .025, .34, M.metal, [0, .22, 0], ch);
  for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * Math.PI + .3, l = limb(.022, .016, M.dark, ch); span(l, V(0, .08, 0), V(Math.sin(a) * .29, .06, Math.cos(a) * .29)); sph(.03, M.dark, [Math.sin(a) * .29, .03, Math.cos(a) * .29], ch, 12); }
  const back = new THREE.Group(); back.position.set(0, .47, -.215); back.rotation.x = -6 * D2R; ch.add(back);
  const bg = mesh(loft([[.1, .19, .02], [.14, .215, .024], [.4, .215, .024], [.46, .18, .02], [.465, .001, .001]], 32, 4), M.dark, null, back); bg.material = M.mid; box(.05, .3, .02, M.dark, [0, .05, -.02], back);
  return { mug, back, nb };
}

const L1 = .285, L2 = .255;
function buildHand(side, parent) { // lokal: +z arah jari, +y punggung tangan
  const h = new THREE.Group(); parent.add(h);
  const p = mesh(loft([[-.01, .026, .013], [.02, .032, .0145], [.06, .041, .0145], [.085, .040, .0115], [.094, .034, .007]], 24, 2.8), M.skin, null, h); p.rotation.x = Math.PI / 2; p.scale.z = -1; p.scale.z = 1;
  const f = [.030, .0105, -.0095, -.029].map((x, i) => { // kelingking → telunjuk untuk side=+1
    const l = [.035, .043, .047, .043][i], g = new THREE.Group(); g.position.set(x * side, 0, .085); h.add(g);
    const seg = (r0, r1, len) => { const a = mesh(new THREE.CapsuleGeometry(r0, len, 5, 12), M.skin); a.rotation.x = Math.PI / 2; a.position.z = len / 2; a.scale.set(1, 1, .95); return a; };
    const mk = (r, len, par) => { const a = mesh(new THREE.CapsuleGeometry(r, len, 5, 12), M.skin, [0, 0, len / 2], par); a.rotation.x = Math.PI / 2; return a; };
    mk(.0088, l, g); const g2 = new THREE.Group(); g2.position.z = l; g.add(g2); mk(.0078, l * .92, g2); return [g, g2, l];
  });
  const th = new THREE.Group(); th.position.set(-.027 * side, -.004, .028); h.add(th);
  const t1 = mesh(new THREE.CapsuleGeometry(.0105, .036, 5, 12), M.skin, [0, 0, .02], th); t1.rotation.x = Math.PI / 2; const th2 = new THREE.Group(); th2.position.z = .042; th.add(th2); const t2 = mesh(new THREE.CapsuleGeometry(.009, .026, 5, 12), M.skin, [0, 0, .014], th2); t2.rotation.x = Math.PI / 2;
  return { g: h, f, th, th2, side };
}
const HEAD = { a: .076, b: .118, c: .097 };
const crown = v => v > 0 ? Math.sqrt(1 - v ** 3.1) / Math.sqrt(Math.max(1e-6, 1 - v * v)) : 1; // v = y / b
const fz = (x, y) => { const v = y / HEAD.b, k = crown(v), a = HEAD.a * k * (v < 0 ? 1 - .2 * (-v) ** 2 : 1), c = HEAD.c * k * (v < 0 ? 1 - .06 * -v : 1); return c * Math.sqrt(Math.max(0, 1 - (x / a) ** 2 - v * v)); };

function buildMan(S) {
  const g = new THREE.Group(); S.add(g);
  const torso = new THREE.Group(); g.add(torso);
  const tg = mesh(loft([[-.07, .165, .115], [.02, .165, .118], [.14, .158, .112, .004], [.27, .172, .114, .01], [.39, .19, .112, .004], [.45, .196, .096, -.004], [.482, .178, .086, -.006], [.505, .14, .078, -.008], [.535, .078, .064, -.008], [.55, .058, .056, -.004]], 40), M.shirt, null, torso);
  const col = mesh(new THREE.TorusGeometry(.058, .012, 10, 30), M.shirtD, [0, .55, -.002], torso); col.rotation.x = Math.PI / 2 + .25;
    const hips = mesh(loft([[-.075, .15, .1], [-.05, .175, .13], [.0, .175, .125], [.03, .166, .117]], 32), M.pants, [0, .5, .01], g);
  for (const s of [-1, 1]) { const hip = V(.095 * s, .505, .02), kn = V(.13 * s, .515, .44), an = V(.12 * s, .09, .4); span(limb(.082, .06, M.pants, g), hip, kn); sph(.06, M.pants, kn.toArray(), g); span(limb(.058, .042, M.pants, g), kn, an); const sh = sph(.05, M.shoe, [.125 * s, .045, .46], g); sh.scale.set(.95, .85, 2.5); }
  const neck = limb(.054, .05, M.skin, g);
  // kepala
  const head = new THREE.Group(); g.add(head);
  const hg = new THREE.SphereGeometry(1, 48, 36), P = hg.attributes.position;
  for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const q = crown(Math.min(y, .9999)), j = y < 0 ? 1 - .2 * y * y : q; P.setXYZ(i, x * HEAD.a * j, y * HEAD.b, z * HEAD.c * (y < 0 ? (z > 0 ? 1 - .06 * -y : 1 - .25 * y * y) : q)); } hg.computeVertexNormals();
  mesh(hg, M.skin, null, head);
  const hr = new THREE.SphereGeometry(1, 72, 60), Q = hr.attributes.position; // rambut: kulit kepala yang ditebalkan di atas garis rambut
  for (let i = 0; i < Q.count; i++) { const x = Q.getX(i), y = Q.getY(i), z = Q.getZ(i), q = crown(Math.min(y, .9999)), j = y < 0 ? 1 - .2 * y * y : q, line = lerp(-.45, .60, clamp((z + .25) / 1.0) ** .8) , k = lerp(.95, 1.055, clamp((y - line) / .07 + .5));
    Q.setXYZ(i, x * HEAD.a * j * k, y * HEAD.b * k, z * HEAD.c * (y < 0 ? (z > 0 ? 1 : 1 - .25 * y * y) : q) * k); } hr.computeVertexNormals(); mesh(hr, M.hair, null, head);
  const z0 = fz(0, .028), z1 = fz(0, -.03), ng = new THREE.BufferGeometry();
  const nv = [[0, .03, z0 - .001], [0, -.018, z1 + .021], [-.0145, -.027, z1 + .0], [.0145, -.027, z1 + .0], [0, -.029, z1 + .014], [-.007, .02, z0 - .003], [.007, .02, z0 - .003]];
  ng.setAttribute('position', new THREE.Float32BufferAttribute(nv.flat(), 3)); ng.setIndex([0, 5, 1, 5, 2, 1, 0, 1, 6, 6, 1, 3, 1, 2, 4, 1, 4, 3]); const nf = ng.toNonIndexed(); nf.computeVertexNormals(); mesh(nf, mat('#bdb5ac', { side: THREE.DoubleSide }), null, head);
  for (const s of [-1, 1]) { const e = sph(.026, M.skin, [.076 * s, -.002, -.008], head, 16); e.scale.set(.35, 1.15, .7); }
  const eyes = [-1, 1].map(s => { const x = .031 * s, y = .008, o = new THREE.Group(); o.position.set(x, y, fz(x, y) - .0075); head.add(o);
    const ball = new THREE.Group(); o.add(ball); sph(.0145, M.eye, null, ball); const ir = sph(.0082, M.iris, [0, 0, .0083], ball, 16); ir.castShadow = false;
    const lid = mesh(new THREE.SphereGeometry(.0158, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat('#a0978e', { side: THREE.DoubleSide }), null, o);
    const low = mesh(new THREE.SphereGeometry(.0154, 24, 12, 0, Math.PI * 2, Math.PI * .5, Math.PI / 2), mat('#aaa198', { side: THREE.DoubleSide }), null, o); low.rotation.x = .55; return { ball, lid, low }; });
  const brows = [-1, 1].map(() => mesh(new THREE.BufferGeometry(), M.brow, null, head, false)), mouth = mesh(new THREE.BufferGeometry(), M.lip, null, head, false);
  const arms = [-1, 1].map(s => ({ s, up: limb(.054, .044, M.shirt, g), fo: limb(.037, .025, M.skin, g), sh: sph(.054, M.shirt, null, g), el: sph(.0445, M.shirt, null, g), cuff: limb(.047, .045, M.shirtD, g), wr: sph(.0245, M.skin, null, g, 16), hand: buildHand(s, g) }));
  return { torso, neck, head, eyes, brows, mouth, arms };
}

export function createScene(data, canvas) {
  const tl = makeTimeline(data), { T, ev } = tl;
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1);
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1;
  const S = new THREE.Scene(); S.background = new THREE.Color('#e8eef2');
  buildRoom(S); const { mug, back, nb } = buildDesk(S, tl), man = buildMan(S);
  S.add(new THREE.HemisphereLight('#e6ecf2', '#a39d96', 1.35));
  const sun = new THREE.DirectionalLight('#fff6ea', 2.7); sun.position.set(5, 2.05, 1.35).multiplyScalar(1.0); sun.target.position.set(0, .95, .1); S.add(sun, sun.target); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -4.4, right: 4.4, top: 2.4, bottom: -2.4, near: .2, far: 11 }); sun.shadow.mapSize.set(4096, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .012; sun.shadow.radius = 5;
  const sky = new THREE.DirectionalLight('#dfeaf5', .75); sky.position.set(3, 2, 2.2); S.add(sky);
  const glow = new THREE.SpotLight('#eaf1ff', 0, 1.6, 50 * D2R, .8, 1.2); glow.position.set(0, .83, .6); glow.target.position.set(0, 1.2, .1); S.add(glow, glow.target);
  const cam = new THREE.PerspectiveCamera(30, 16 / 9, .05, 30);

  // ---- akting. Setiap kunci: [waktu, nilai]; T('03', .4) = 0,4 dtk setelah shot 3 mulai ----
  const K = {
    lean: [[0, 2], [T('01', 1.5), 2], [T('01', 2.8), 4], [T('03', .3), 4], [T('03', 1.7), 12], [T('10'), 12], [T('10', 1.1), 13.5], [T('11'), 13], [T('12', .05), 13], [T('12', 1.15), 18.5], [T('17'), 14], [T('17', 1.8), 15], [T('19', .1), 17.5], [T('19', 1.15), -13], [T('20'), -13], [T('21'), 7], [T('23'), 0], [T('23', .9), 0], [T('23', 2.6), 7]],
    brow: [[0, 0], [T('01', 1.4), 0], [T('01', 1.7), .3], [T('03', .15), .1], [T('03', .55), 1.15], [T('06', .8), 1.0], [T('06', 1.6), .15], [T('10', .35), .15], [T('10', .75), .75], [T('12'), .7], [T('17'), .45], [T('19', .3), .45], [T('19', 1), .75], [T('23'), .4]],
    drop: [[T('06', .85), 0], [T('06', 1.55), 1], [T('10', .35), .8], [T('10', .75), 0]], // satu alis turun sedikit
    wide: [[T('10', .4), 0], [T('10', .72), 1], [T('12'), .6], [T('17'), .15], [T('17', 1.2), 0]], // mata membesar
    still: [[T('06', .8), 0], [T('06', 1.5), 1], [T('08'), 1], [T('10'), 0]], // badan diam
    turn: [[T('19', .3), 0], [T('19', 1.1), 9], [T('20'), 9], [T('21'), 0]],
    furrow: [[0, .1], [T('01', 1.4), 0], [T('23'), 0]],
    smile: [[0, 0], [T('03', .5), 0], [T('03', 1.3), .68], [T('06', .8), .68], [T('06', 1.6), 0], [T('17', .2), 0], [T('17', 1.5), .62], [T('19', .2), .6], [T('19', 1.0), 1.35], [T('21'), 1], [T('23'), .3], [T('23', .5), .6], [T('23', 3), .45]],
    roll: [[0, 0], [T('08'), 0], [T('10', .3), 0], [T('10', 1.1), 3], [T('12', 1), 4], [T('15', .1), 4], [T('17'), 0], [T('19', .3), 0], [T('19', 1.1), -3], [T('21'), 0]],
    cur: [[0, 0]],
    nod: [[T('17', .5), 0], [T('17', .82), 7.5], [T('17', 1.2), 0], [T('19'), 0]],
    mug: [[0, [.15, .99, .285]], [T('01', .25), [.15, .99, .285]], [T('01', 1.2), [.13, 1.045, .265]], [T('01', 1.6), [.13, 1.045, .265]], [T('01', 2.6), [.16, .97, .29]], [T('03', .05), [.16, .97, .29]], [ev.mugDown, MUG0], [T('22'), MUG0], [T('23'), [.05, 1.12, .27]], [T('23', .08), [.05, 1.12, .27]], [T('23', .72), [.17, .95, .30]], [T('23', 1.75), [.17, .95, .30]], [ev.mugBack, MUG0]],
    sip: [[T('22'), 0], [T('23'), 1], [T('23', .06), 1], [T('23', .5), 0]], sipTilt: [[T('22'), 0], [T('23'), .85], [T('23', .36), 0]],
  };
  const lidP = (u, v) => { const y = .017 + .0 + (.022 + .17 * (1 - v)), a = 17 * D2R, h = .022 + .17 * (1 - v); return [.151 - .302 * u, DESK + .017 + h * Math.cos(a), .585 + h * Math.sin(a)]; };
  const NOTE = [-.40, DESK + .01, .46], REPLY = lidP(.35, .75), SENDER = lidP(.3, .06), MIDS = lidP(.5, .4), MUGG = [.3, DESK + .06, .42], AWAY = [.25, 1.0, 1.6];
  const read = (t0, n, v0, v1, d) => Array.from({ length: n }, (_, i) => [[t0 + i * d, lidP(.2, lerp(v0, v1, i / n))], [t0 + i * d + d * .75, lidP(.75, lerp(v0, v1, i / n))]]).flat();
  // Setup B: tatapan diarahkan ke sasaran semu tepat di atas tutup laptop, supaya jatuh sedikit di bawah lensa.
  // Kalau memakai posisi layar sebenarnya, ia terlihat menunduk ke keyboard.
  const upP = (u, v) => [.13 - .26 * u, 1.0 + .13 * (1 - v), .66], UP_REPLY = upP(.35, .9), UP_SENDER = upP(.3, -.15), UP = upP(.45, .35);
  const readUp = (t0, n, v0, v1, d) => read(t0, n, v0, v1, d).map(([t, p]) => [t, [p[0] * .85, 1.0 + .13 * (1 - (DESK + .2 - p[1]) / .17), .66]]);
  const G = [[0, NOTE], [T('01', 1.42), NOTE], [T('01', 1.58), MIDS], [T('02'), MIDS], ...readUp(T('03'), 3, .2, .45, .7), [T('04'), REPLY], [T('05'), REPLY], [T('06'), UP_REPLY], [T('06', 1.55), UP_REPLY], [T('06', 1.72), UP_SENDER], [T('07'), UP_SENDER], [T('08'), MIDS], [T('09'), MIDS], [T('10'), UP], [T('10', .4), UP], [T('10', .55), upP(.3, .05)], [T('10', .95), upP(.3, .05)], [T('10', 1.15), upP(.6, .15)], [T('11'), MIDS], [T('12', .2), lidP(.4, .3)], [T('12', 1.3), lidP(.55, .75)], [T('15'), MIDS], [T('16'), MIDS], [T('17'), upP(.35, .2)], [T('17', 1.35), upP(.35, .2)], [T('17', 1.5), upP(.55, .2)], [T('18'), UP], [T('19'), MIDS], [T('19', .5), lidP(.5, .1)], [T('21'), REPLY], [T('22'), REPLY], [T('23'), AWAY], [T('23', .2), AWAY], [T('23', .4), MIDS], [T('23', 1.7), MIDS], [T('23', 1.9), MUGG], [T('23', 2.4), MUGG], [T('23', 2.65), REPLY]];
  // kepala mengikuti mata: rata-rata gaze di jendela waktu belakangan, dibatasi agar tidak menembus cut
  const cutsReset = ['01', '03', '06', '08', '10', '12', '15', '17', '19', '21', '23'].map(i => T(i));
  const headGaze = t => { const lo = Math.max(...cutsReset.filter(c => c <= t + 1e-6)); let s = [0, 0, 0], w = 0; for (let i = 0; i <= 12; i++) { const u = i / 12, k = Math.sin(Math.PI * (.08 + .84 * u)), g = track(G, Math.max(lo, t - .06 - u * .5)); s = s.map((v, j) => v + g[j] * k); w += k; } return s.map(v => v / w); };
  const blinks = [T('01', .5), T('01', 1.72), T('03', 1.5), T('06', .95), T('06', 2.3), T('10', .2), T('12', .3), T('17', .12), T('19', .35), T('23', .35), T('23', 1.85), T('23', 3.4), T('23', 5.0)];
  const blink = t => Math.max(0, ...blinks.map(b => { const d = (t - b) / .15; return Math.abs(d) < 1 ? Math.cos(d * Math.PI / 2) ** 1.2 : 0; }));
  const HL = [[0, 'mug'], [T('04', 0), 'mug'], [T('04', .86), 'key'], [T('10', -.01), 'key'], [T('10'), 'rest'], [T('19', .12), 'rest'], [T('19', .95), 'belly'], [T('21', -.01), 'belly'], [T('21'), 'key'], [T('23', -.01), 'key'], [T('23'), 'mug'], [ev.mugBack + .08, 'mug'], [T('23', 3.5), 'key']];
  const HR = [[0, 'note'], [T('01', 1.75), 'note'], [T('01', 2.5), 'pad'], [T('04', .08), 'pad'], [T('04', .6), 'key'], [T('10', -.01), 'key'], [T('10'), 'pad'], [T('19', .05), 'pad'], [T('19', .85), 'belly'], [T('21', -.01), 'belly'], [T('21'), 'key'], [T('23', -.01), 'key'], [T('23'), 'pad'], [T('23', 2.9), 'pad'], [T('23', 3.45), 'key']];

  // huruf → tangan, jari (0 kelingking … 3 telunjuk), posisi tuts
  const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm,.'];
  const keyInfo = ch => { if (ch === ' ') return { s: -1, f: 4, x: 0, z: .472 }; if (ch === 'CTRL') return { s: 1, f: 0, x: .125, z: .47 }; for (let r = 0; r < 3; r++) { const i = rows[r].indexOf(ch); if (i < 0) continue; const x = .112 - i * .02 - r * .006, z = .53 - r * .02; return i < 5 ? { s: 1, f: Math.min(i, 3), x, z } : { s: -1, f: Math.max(0, 3 - Math.max(0, i - 6)), x, z }; } return { s: -1, f: 3, x: -.03, z: .5 }; };
  const presses = [...ev.keys, [ev.newTab - .1, 'CTRL'], [ev.newTab, 't']].map(([t, ch]) => ({ t, ...keyInfo(ch) })).sort((a, b) => a.t - b.t);
  { const n = presses.find(p => Math.abs(p.t - ev.newTab) < 1e-6); Object.assign(n, { s: -1, f: 3 }); }
  const FX = [.030, .0105, -.0095, -.029];
  const homeX = { 1: .071, [-1]: -.049 };
  const noise = (t, a, b) => Math.sin(t * 1.13 + a) * .6 + Math.sin(t * 2.07 + b) * .4;
  const qOf = (f, u) => { const z = f.clone().normalize(), y = u.clone().addScaledVector(z, -u.dot(z)).normalize(), x = y.clone().cross(z); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
  const curlTip = (a1, a2, l) => ({ d: l * Math.sin(a1) + l * .92 * Math.sin(a1 + a2), f: l * Math.cos(a1) + l * .92 * Math.cos(a1 + a2) });
  const HOVER = curlTip(24 * D2R, 40 * D2R, .045);
  const mugQ = t => new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -38 * D2R * track(K.sipTilt, t));
  let mugP = V();
  function pose(name, s, t) {
    const A = 24 * D2R, B = 40 * D2R;
    if (name === 'mug') { const qm = mugQ(t), q = qm.clone().multiply(qOf(V(-.3, .0, .95), V(.95, .12, .3))); return { p: mugP.clone().sub(V(0, -.053, .074).applyQuaternion(q)), q, c: [[.52, 1.12], [.5, 1.1], [.48, 1.08], [.46, 1.05]], th: [-.95, .35, .5] }; }
    if (name === 'key') {
      const mine = presses.filter(p => p.s === s); let dx = 0, dz = 0; const tap = [0, 0, 0, 0, 0];
      const off = p => [clamp((p.x - (homeX[s] + (p.f < 4 ? FX[p.f] * s : 0))) * .8, -.022, .022), clamp((p.z - .51) * .8, -.02, .02)];
      const kk = [[-1, [0, 0]]]; mine.forEach((p, i) => { const pr = mine[i - 1], nx = mine[i + 1]; if (!pr || p.t - pr.t > .7) kk.push([p.t - .22, [0, 0]]); kk.push([p.t - .015, off(p)]); if (!nx || nx.t - p.t > .7) kk.push([p.t + .35, [0, 0]]); tap[p.f] = Math.max(tap[p.f], p.x === .125 ? clamp(1 - Math.abs(t - p.t - .1) / .2) : clamp(1 - Math.abs(t - p.t) / .075)); });
      [dx, dz] = track(kk, t); const typing = mine.some(p => Math.abs(p.t - t) < .5) ? 1 : 0, lift = .35;
      const c = [0, 1, 2, 3].map(i => { const u = ease(tap[i]); return [A - .16 * lift * (1 - u) + .03 * u - .02 * i, B - .1 * (1 - u) + .02 * u]; });
      return { p: V(homeX[s] + dx + .028 * s, KEYTOP + .0085 + HOVER.d, .513 - .083 - HOVER.f + dz), q: qOf(V(-.17 * s, 0, 1), V(.1 * s, 1, .02)), c, th: [-.55 + .0, .32 + .18 * ease(tap[4]), .15] };
    }
    if (name === 'pad') {
      let dz = 0, tap = 0; for (const b of ev.scrolls) { const u = (t - b) / .42; if (u > 0 && u < 1) dz = u < .62 ? lerp(-.014, .016, ease(u / .62)) : lerp(.016, -.014, ease((u - .62) / .38)), tap = u < .62 ? 0 : -Math.sin(Math.PI * (u - .62) / .38); else if (dz === 0 && u <= 0 && u > -.3) dz = -.014 * ease(1 + u / .3); }
      if (t >= ev.scrolls.at(-1) && t < T('16')) { const u = (t - ev.scrolls.at(-1)) / .26; dz = lerp(-.014, .016, ease(u)); tap = 0; }
      const cl = (i, o) => [A - .05 + o, B];
      return { p: V(-.006 + .015, DESK + .018 + .0085 + HOVER.d - .002 - tap * .006, .405 - .083 - HOVER.f + dz), q: qOf(V(.1, 0, 1), V(-.08, 1, 0)), c: [cl(0, -.25), cl(1, -.2), cl(2, .06), cl(3, .06)], th: [-.6, .2, .2] };
    }
    if (name === 'belly') return s > 0 ? { p: V(.105, .80, .135), q: qOf(V(-1, -.06, .12), V(.12, .12, 1)), c: [[.16, .3], [.16, .3], [.16, .3], [.16, .3]], th: [-.3, -.1, .1] } : { p: V(-.115, .835, .165), q: qOf(V(1, -.14, .1), V(-.1, .15, 1)), c: [[.18, .34], [.18, .34], [.18, .34], [.18, .34]], th: [-.3, -.1, .1] };
    if (name === 'note') { const y = Math.sin(t * 1.1) * .012; return { p: V(-.37 + y, DESK + .018 + .0085 + HOVER.d - .004, .30), q: qOf(V(-.22, 0, 1), V(-.15, 1, 0)), c: [[.6, .9], [.6, .9], [.55, .85], [A + .02, B - .1]], th: [-.4, .3, .3] }; }
    return { p: V(.262, DESK + .036, .30), q: qOf(V(-.12, -.03, 1), V(.03, 1, .03)), c: [[.12, .22], [.12, .22], [.12, .22], [.12, .22]], th: [-.6, .15, .1] };
  }
  function handAt(keys, s, t) {
    let i = keys.length - 1; while (i > 0 && t < keys[i][0]) i--; const a = keys[i], b = keys[i + 1];
    if (!b || a[1] === b[1]) return pose(a[1], s, t);
    const k = clamp((t - a[0]) / (b[0] - a[0])), A = pose(a[1], s, t), B = pose(b[1], s, t), from = a[1] === 'mug', to = b[1] === 'mug';
    // dekat mug: tangan naik dulu sebelum bergeser (atau bergeser dulu sebelum turun), supaya jari tidak menembus mug
    const u = ease(from ? (k - .22) / .78 : to ? k / .78 : k), hop = Math.sin(Math.PI * (from ? ease(k) ** .7 : to ? 1 - ease(1 - k) ** .7 : ease(k))), near = from || to;
    const p = A.p.clone().lerp(B.p, u), q = A.q.clone().slerp(B.q, u); p.y += (near ? .11 : .045) * hop; if (near) p.x += .025 * hop;
    return { p, q, c: A.c.map((v, j) => v.map((x, k) => Math.max(.05, lerp(x, B.c[j][k], u) - (near ? .45 : .18) * hop))), th: A.th.map((x, k) => lerp(x, B.th[k], u)) };
  }
  const tube = (o, pts, r, n = 14) => { o.geometry.dispose(); o.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, r, 8); };

  function act(t) {
    const calm = 1 - .85 * track(K.still, t), inB = tl.shotAtFrame(Math.round(t * tl.fps)).setup === 'B';
    const br = Math.sin(t * 2 * Math.PI / 3.7), lean = track(K.lean, t) * D2R + calm * (br * .0035 + noise(t, 1, 2) * .003);
    man.torso.position.set(0, .5, 0); man.torso.rotation.set(lean, calm * noise(t, 3, 5) * .008, calm * noise(t, 7, 4) * .004); man.torso.scale.set(1 + br * .004, 1, 1 + br * .012); man.torso.updateMatrixWorld(true);
    back.rotation.x = Math.min(-6 * D2R, lean - 1 * D2R); // sandaran ikut rebah
    const w = p => p.applyMatrix4(man.torso.matrixWorld);
    // kepala + mata
    const g = track(G, t), hgz = headGaze(t), base = w(V(0, .585, .006));
    const ang = (from, to) => { const d = V(...to).sub(from); return [Math.atan2(d.x, d.z), Math.atan2(-d.y, Math.hypot(d.x, d.z))]; };
    const eyeP = base.clone().add(V(0, .13, .09)), [hy, hp] = ang(eyeP, hgz), [ey, ep] = ang(eyeP, g);
    const tilt = track(K.sipTilt, t), yaw = hy * .78 + track(K.turn, t) * D2R + calm * noise(t, 2, 9) * .012, pit = hp * (inB ? .3 : .5) + track(K.nod, t) * D2R + calm * noise(t, 5, 1) * .008 - tilt * .2, roll = track(K.roll, t) * D2R + calm * noise(t, 8, 3) * .008;
    man.head.quaternion.setFromEuler(new THREE.Euler(pit, yaw, roll, 'YXZ')); man.head.position.copy(base).add(V(0, .118, .022).applyQuaternion(man.head.quaternion));
    span(man.neck, w(V(0, .5, -.008)), man.head.position.clone().add(V(0, -.05, -.025).applyQuaternion(man.head.quaternion)));
    const bl = blink(t), ry = clamp(ey - yaw, -.5, .5), rp = clamp(ep - pit, -.3, .5);
    man.eyes.forEach(e => { e.ball.rotation.set(rp, ry, 0, 'YXZ'); const br_ = track(K.brow, t), wd = track(K.wide, t), open = -.5 - .1 * br_ - .2 * wd + rp * .5 + .08 * track(K.smile, t); e.lid.rotation.x = lerp(open, .62, bl); e.low.rotation.x = .5 + .12 * wd + rp * .25 - .12 * Math.max(0, track(K.smile, t)); });
    const b = track(K.brow, t), fu = track(K.furrow, t), sm = track(K.smile, t), cur = track(K.cur, t); // cur: satu alis lebih tinggi (penasaran)
    man.brows.forEach((o, i) => { const s = i ? 1 : -1; tube(o, [0, .33, .7, 1].map((u, j) => { const x = (.0135 - fu * .0025 + u * .036) * s, y = .036 + b * .012 - (i ? 0 : .0065) * track(K.drop, t) * [1.25, 1.1, .8, .5][j] + [.0055 - fu * .0055, .006 - fu * .0025, .0035 + b * .001, -.0025][j]; return V(x, y, fz(x, y) + .0015); }), .0033); });
    const mw = .0235 + sm * .0055, my = -.063;
    tube(man.mouth, [-1, -.55, 0, .55, 1].map(u => { const x = u * mw, y = my + (u * u - .35) * sm * .0125; return V(x, y, fz(x, y) + .001); }), .0026);
    man.head.updateMatrixWorld(true);
    // mug
    const sip = track(K.sip, t), qm = mugQ(t); mugP = V(...track(K.mug, t));
    if (sip > 0) { const mo = V(0, my - .004, fz(0, my) + .004).applyMatrix4(man.head.matrixWorld); mugP.lerp(mo.sub(V(0, .0475, -.037).applyQuaternion(qm)), sip); }
    mug.position.copy(mugP); mug.quaternion.copy(qm);
    // lengan
    for (const a of man.arms) {
      const s = a.s, H = handAt(s > 0 ? HL : HR, s, t), sh = w(V(.172 * s, .438, -.004)), d = H.p.clone().sub(sh), L = Math.min(d.length(), L1 + L2 - .004); d.normalize();
      const wr = sh.clone().addScaledVector(d, L), x = (L1 * L1 - L2 * L2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, L1 * L1 - x * x)), pole = V(s * .85, -.75, -.35); pole.addScaledVector(d, -pole.dot(d)).normalize();
      // putar siku ke luar secukupnya supaya lengan tidak menembus meja
      const elAt = f => sh.clone().addScaledVector(d, x).addScaledVector(pole.clone().applyAxisAngle(d, f * s), h);
      const slack = z => .5 * (1 - ease((z - .06) / .13)); // halus, supaya siku tidak meloncat saat melewati tepi meja
      const gap = f => { const e = elAt(f); let m = 9; for (let i = 0; i <= 16; i++) { const u = i / 16, p = sh.clone().lerp(e, u), q = e.clone().lerp(wr, u); m = Math.min(m, p.y - .05 - DESK + slack(p.z), q.y - lerp(.047, .024, u) - DESK + slack(q.z)); } return m; };
      let f1 = .45 * (1 - ease((wr.y - .84) / .16)); if (gap(f1) < .002) { while (f1 < 1.9 && gap(f1) < .002) f1 += .06; let lo = f1 - .06, hi = f1; for (let i = 0; i < 9; i++) { const c = (lo + hi) / 2; gap(c) < .002 ? lo = c : hi = c; } f1 = hi; }
      a.swivel = f1; a.gap = gap(f1); const el = elAt(f1); a.reach = H.p.distanceTo(wr); a.elbow = el;
      a.sh.position.copy(sh); a.el.position.copy(el); a.wr.position.copy(wr); span(a.up, sh, el); span(a.fo, el, wr); span(a.cuff, el.clone().lerp(wr, .02), el.clone().lerp(wr, .2));
      const hd = a.hand; hd.g.position.copy(wr); hd.g.quaternion.copy(H.q); hd.f.forEach(([g1, g2], i) => { g1.rotation.x = H.c[i][0]; g2.rotation.x = H.c[i][1]; g1.rotation.y = FX[i] * s * 1.2; });
      hd.th.rotation.set(H.th[1], H.th[0] * s, 0, 'YXZ'); hd.th2.rotation.set(H.th[2] * .4, H.th[2] * s, 0);
    }
    // cahaya layar ke wajah
    const e = ev.siteLoads, k = t < e || t > T('20') ? .42 : t < e + .16 ? lerp(.42, 0, (t - e) / .16) : track([[e + .16, 0], [e + .32, 0], [e + .55, 1.0], [e + .9, .75]], t);
    glow.intensity = k; glow.color.set(t < e || t >= T('20') ? '#dfe9ff' : '#ffe6c4');
    glow.target.position.copy(man.head.position);
  }
  function setCamera(shot, t) {
    const s = data.setups[shot.setup], c = shot.camera || {}, u = c.to_pos ? ease((t - shot.start) / (shot.duration - 1 / 24 - (c.settle || 0))) : 0;
    const mix = (a, b) => a.map((v, i) => lerp(v, (b || a)[i], u)); nb.visible = shot.setup !== 'D'; // buku catatan disingkirkan di shot 11 supaya sisi kanan frame bersih
    cam.fov = 2 * Math.atan(36 * 9 / 16 / 2 / s.lens_mm) / D2R; cam.updateProjectionMatrix(); cam.position.set(...mix(s.pos, c.to_pos)); cam.lookAt(...mix(s.look_at, c.to_look_at));
  }
  return { tl, man, cam, scene: S, renderer: R, render3d(shot, t, w, h) { const z = R.getSize(new THREE.Vector2()); if (z.x !== w || z.y !== h) R.setSize(w, h, false); act(t); setCamera(shot, t); R.render(S, cam); },
    fingertip(s, i) { const a = man.arms.find(a => a.s === s); S.updateMatrixWorld(true); return a.hand.f[i][1].localToWorld(V(0, 0, a.hand.f[i][2] * .92)); } };
}
