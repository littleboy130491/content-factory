#!/usr/bin/env python3
# /// script
# dependencies = ["opencv-python-headless", "pillow"]
# ///
"""Bedah video referensi: potongan shot, durasi, gerak kamera, dan contact sheet.

Pakai:
  uv run analyze_reference.py video.mp4 folder_output/

Hasil: shots.md (tabel) dan sheet-NN.jpg (satu baris per shot, 4 frame).
Deteksi cut dan gerak kamera adalah perkiraan. Selalu cocokkan dengan sheet:
benda besar yang melintas bisa terbaca sebagai cut, dan gerak yang sangat singkat bisa terlewat.
"""
import sys, os, cv2, numpy as np
from PIL import Image, ImageDraw

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
cap = cv2.VideoCapture(src)
fps = cap.get(cv2.CAP_PROP_FPS) or 24
W, H = 320, 180
prev = ph = None
rows, cuts, thumbs, i = [], [], [], 0
while True:
    ok, f = cap.read()
    if not ok:
        break
    s = cv2.resize(f, (W, H)); g = cv2.cvtColor(s, cv2.COLOR_BGR2GRAY)
    thumbs.append(cv2.imencode(".jpg", s, [1, 88])[1])
    h = cv2.normalize(cv2.calcHist([s], [0, 1, 2], None, [8] * 3, [0, 256] * 3), None).flatten()
    if prev is not None:
        d = float(np.mean(cv2.absdiff(g, prev))); hc = cv2.compareHist(h, ph, cv2.HISTCMP_CORREL)
        inl, move = 0, None
        p = cv2.goodFeaturesToTrack(prev, 200, .01, 6)
        if p is not None:
            q, st, _ = cv2.calcOpticalFlowPyrLK(prev, g, p, None); k = st.ravel() == 1
            if k.sum() > 8:
                M, ok2 = cv2.estimateAffinePartial2D(p[k], q[k], ransacReprojThreshold=1.0)
                if M is not None:
                    inl = float(ok2.mean()); c = M @ np.array([W / 2, H / 2, 1])
                    move = (c[0] - W / 2, c[1] - H / 2, float(np.hypot(M[0, 0], M[1, 0])))
        rows.append((i, inl, move))
        if ((d > 14 and inl < .45) or (d > 9 and hc < .55)) and (not cuts or i - cuts[-1] > 5):
            cuts.append(i)
    prev, ph = g, h; i += 1

b = [0] + cuts + [i]; shots = list(zip(b, b[1:])); L = np.array([(e - a) / fps for a, e in shots])
md = [f"Shot: {len(L)} · rata-rata {L.mean():.2f} dtk · median {np.median(L):.2f} · terpendek {L.min():.2f} · terpanjang {L.max():.2f}",
      "", "Pan/tilt dalam % lebar/tinggi frame per detik, zoom dalam % per detik (positif = push-in).", "",
      "| # | Mulai | Durasi | Pan | Tilt | Zoom | Perkiraan |", "|---|---|---|---|---|---|---|"]
for n, (a, e) in enumerate(shots, 1):
    m = [r[2] for r in rows if a < r[0] < e and r[2] and r[1] > .35]
    if len(m) < 5:
        md.append(f"| {n} | {a/fps:.1f} | {(e-a)/fps:.1f} | – | – | – | tidak terbaca |"); continue
    x, y, z = np.median(np.array(m), 0)
    px, ty, zm = -x * fps / W * 100, -y * fps / H * 100, (z - 1) * fps * 100
    t = []
    if abs(px) > 2: t.append("geser " + ("kanan" if px > 0 else "kiri"))
    if abs(ty) > 3: t.append("tilt " + ("turun" if ty > 0 else "naik"))
    if zm > 1: t.append("push-in")
    if zm < -1: t.append("pull-out")
    md.append(f"| {n} | {a/fps:.1f} | {(e-a)/fps:.1f} | {px:.0f} | {ty:.0f} | {zm:.0f} | {', '.join(t) or 'nyaris diam'} |")
open(os.path.join(out, "shots.md"), "w").write("# Data shot (otomatis)\n\n" + "\n".join(md) + "\n")

for p in range(0, len(shots), 8):
    grp = shots[p:p + 8]; S = Image.new("RGB", (W * 4, H * len(grp)))
    for r, (a, e) in enumerate(grp):
        for c, q in enumerate((.05, .35, .65, .95)):
            fr = cv2.imdecode(thumbs[min(e - 1, int(a + (e - a) * q))], 1)
            im = Image.fromarray(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))
            ImageDraw.Draw(im).text((4, 4), f"#{p+r+1} {(a+(e-a)*q)/fps:.1f}s", fill="yellow", stroke_width=2, stroke_fill="black")
            S.paste(im, (c * W, r * H))
    S.save(os.path.join(out, f"sheet-{p//8+1:02}.jpg"), quality=85)
print(md[0])
