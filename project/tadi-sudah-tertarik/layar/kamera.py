# /// script
# dependencies = ["opencv-python-headless","numpy"]
# ///
"""Kamera virtual untuk rekam.mjs: bingkai, perspektif sangat kecil, gradasi cahaya jendela dari kanan, grain tipis.
uv run layar/kamera.py folder-gambar keluaran.mp4"""
import cv2, numpy as np, json, os, subprocess, sys, pathlib; cv2.setNumThreads(3)
D = pathlib.Path(sys.argv[1]); J = json.load(open(D/'frame.json')); W = int(os.environ.get('LEBAR', 1280)); H, S = W*9//16, 2; s = J['dsf']; ax, ay = J['asal']; tmp = {}
def gambar(i, kecil, gulir=0):
    if (i, kecil) not in tmp:
        while len(tmp) > 10: tmp.pop(next(iter(tmp)))
        g = cv2.imread(str(next(D.glob(f'{i}.*')))); tmp[i, kecil] = cv2.resize(g, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA) if kecil else g
    g = tmp[i, kecil]; n = int(round(gulir*s/(2 if kecil else 1)))
    if n < 2: return g
    y = int((85 if gulir > 1.5 and J.get('tembus') else 157)*s/(2 if kecil else 1)); g = g.copy(); g[y:] = cv2.blur(g[y:], (1, n), borderType=cv2.BORDER_REPLICATE); return g  # isi halaman buram searah scroll, kepala situs diam
def bidik(i, x, y, w, S=S, gulir=0):
    kecil = w*s/W > 2.2; k = s/2 if kecil else s; h = w*9/16; g = gambar(i, kecil, gulir)
    q = np.float32([[x+.004*w, y+.005*h], [x+w, y], [x+w, y+h], [x+.001*w, y+.996*h]])  # sisi kiri sedikit lebih dekat
    q = (q-[ax, ay])*k-.5
    T = cv2.getPerspectiveTransform(np.float32(q), np.float32([[-.5, -.5], [W*S-.5, -.5], [W*S-.5, H*S-.5], [-.5, H*S-.5]]))
    return cv2.resize(cv2.warpPerspective(g, T, (W*S, H*S), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE), (W, H), interpolation=cv2.INTER_AREA).astype(np.float32)
X, Y = np.meshgrid(np.linspace(0, 1, W, dtype=np.float32), np.linspace(0, 1, H, dtype=np.float32))
L = (.945+.05*X**1.3-.02*Y*(1-X)-.05*((X-.5)**2+(Y-.5)**2))[..., None]*np.float32([.985, .995, 1.])
rng = np.random.default_rng(3); G = [cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), .8)[..., None]*2.6 for _ in range(12)]
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '24', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', sys.argv[2]], stdin=subprocess.PIPE)
lama = kunci = None
for n, F in enumerate(J['frame']):
    if F != kunci:
        k0, k1 = np.array(F['a']), np.array(F['b']); geser = np.abs(np.r_[k1[:2]-k0[:2], k1[2]-k0[2]]).max()*W/k0[2]
        if geser > 3: m = int(min(28, 6+geser/3)); lama = sum(bidik(F['i'], *(k0+(k1-k0)*j/(m-1)), 1) for j in range(m))/m  # kamera bergerak cepat
        else: lama = bidik(F['i'], *k0, gulir=F['gulir'])
        kunci = F
    p.stdin.write(np.clip(5+lama*L*.98+G[n % 12], 0, 255).astype(np.uint8).tobytes())
p.stdin.close(); sys.exit(p.wait())
