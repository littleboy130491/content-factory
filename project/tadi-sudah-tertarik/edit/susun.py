# /// script
# dependencies = ["opencv-python-headless","numpy"]
# ///
"""Susun potongan 30 detik. uv run edit/susun.py keluaran.mp4 [folder-klip]   (bawaan klip-720; klip-draf = potongan 1-7, berkas NN-a.mp4)"""
import cv2, numpy as np, json, subprocess, sys, pathlib, tempfile, multiprocessing, shutil
cv2.setNumThreads(1)  # wajib sebelum fork
M = pathlib.Path(__file__).resolve().parent.parent; W, H = 1280, 720; J = json.load(open(M/'edit/waktu.json')); FPS = J['fps']; E = J['ev']; K = M/(sys.argv[2] if len(sys.argv) > 2 else 'klip-720')
from buku import latar, ganti01, ganti10c  # buku 3D, hanya untuk klip-draf
BARU = K.name == 'klip-720'
AMBIL = {'08': 'b'} if BARU else {'01': 'b', '03': 'b', '05': 'b', '10': 'c'}  # take yang dipakai bila bukan a
MULAI = {'01': 0, '03': 6, '05': 34 if BARU else 28, '08': 10 if BARU else 0, '10': 0}  # frame awal yang diambil dari klip
def baca(p):
    c = cv2.VideoCapture(str(p)); o = []
    while True:
        ok, f = c.read()
        if not ok: return o
        o.append(f)
from warna import ratakan, luruhkan
def dorong(f, z):  # kamera maju pelan ke arah wajah dan buku
    return cv2.warpAffine(f, np.float32([[z, 0, 610*(1-z)], [0, z, 300*(1-z)]]), (W, H), flags=cv2.INTER_LANCZOS4)
def putar(s):  # adegan buku tipis (potongan 18). Versi buku tebal ada di potongan 12-17
    A = cv2.imread(str(M/'refs/keyframe/shot-10-tipis-awal.jpg')); T = baca(K/'10-t.mp4'); k10 = [(370, 110, 480, 460)]
    if s == '01':  # putaran dan jatuhnya searah dengan adegan akhir (searah jarum jam dari atas); lihat awal.py
        from awal import sambung, KOTAK_C
        return sambung(ratakan(T[68:135], A, k10)[10:57], ratakan([cv2.flip(f, 1) for f in baca(K/'01-c.mp4')], A, KOTAK_C))
    # 10-y: tangan kiri memegang tepi buku, mengayun, dan melepasnya saat buku sudah berputar (searah jarum jam dari atas).
    # Klip 10-t dan 10-l berputar ke arah sebaliknya, jadi putaran stabilnya dimainkan mundur supaya searah.
    # Sambungan dipilih dengan mencoba semua kombinasi titik potong terhadap frame berikut yang asli: 10-y 50 = 10-l 64, 10-l 51 = 10-t 90, 10-t 53 = 10-t 85
    Y, T, L = (ratakan(q, A, k10) for q in (baca(K/'10-y.mp4'), T, baca(K/'10-l.mp4')))
    b = Y[:50]+luruhkan(Y[50], L[64], L[64:51:-1])+luruhkan(L[51], T[90], T[90:53:-1])+luruhkan(T[53], T[85], T[85:36:-1])
    return [dorong(f, 1+.07*ease((i-20)/125)) for i, f in enumerate(b)]
def sudut(f):  # empat sudut layar laptop yang putih
    h, w = f.shape[:2]; g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY); x, y = int(w*.67), int(h*.6); r = np.median(g[y-9:y+9, x-9:x+9])
    m = cv2.erode((g > r*.72).astype(np.uint8), np.ones((3, 3))); lab = cv2.connectedComponents(m, connectivity=4)[1]; m = cv2.dilate((lab == lab[y, x]).astype(np.uint8)*255, np.ones((3, 3)))
    k = cv2.convexHull(max(cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea))
    for e in np.linspace(.01, .12, 40):
        a = cv2.approxPolyDP(k, e*cv2.arcLength(k, True), True)
        if len(a) == 4: break
    a = a.reshape(-1, 2).astype(float); s = a.sum(1); t = a[:, 0]-a[:, 1]; return np.array([a[s.argmin()], a[t.argmax()], a[s.argmax()], a[t.argmin()]]), cv2.contourArea(k)
def tempel(fs):  # isi laptop shot 08
    q, ar = zip(*[sudut(cv2.resize(f, (640, 360), interpolation=cv2.INTER_AREA)) for f in fs]); q0 = np.array(q); x = np.arange(len(q0)); q = np.stack([[np.polyval(np.polyfit(x, q0[:, i, j], 3), x) for j in (0, 1)] for i in range(4)]).transpose(2, 0, 1)
    print('layar: luas', round(min(ar)), round(max(ar)), 'simpangan px', round(float(np.abs(q-q0).max()), 1)); D = M/'edit/layar/08'; idx = [x['i'] for x in json.load(open(D/'frame.json'))['frame']]; o = []
    for f, c, i in zip(fs, q, idx):
        s = cv2.imread(str(D/f'{i}.jpg')); hh, hw = s.shape[:2]; F = cv2.resize(f, (W, H), interpolation=cv2.INTER_LANCZOS4); z = c*2; z = z+np.sign(z-z.mean(0))*2.5
        T = cv2.getPerspectiveTransform(np.float32([[0, 0], [hw, 0], [hw, hh], [0, hh]]), np.float32(z)); a = cv2.warpPerspective(cv2.GaussianBlur(s, (0, 0), 1.7), T, (W, H), flags=cv2.INTER_AREA); m = cv2.GaussianBlur(cv2.warpPerspective(np.full((hh, hw), 255, np.uint8), T, (W, H)), (0, 0), 1.2)[..., None]/255.
        L = cv2.GaussianBlur(cv2.cvtColor(F, cv2.COLOR_BGR2GRAY), (0, 0), 14).astype(float)[..., None]; o.append(np.clip(F*(1-m)+(cv2.GaussianBlur(a, (0, 0), .9)*np.clip(L/235, .86, .97)*.95+9)*m, 0, 255).astype(np.uint8))
    return o
ov = {n: cv2.resize(cv2.imread(str(M/f'edit/{n}.png'), cv2.IMREAD_UNCHANGED), (W, H), interpolation=cv2.INTER_AREA).astype(np.float32) for n in ('teks', 'logo')}; ov['logo'][..., :3] = 255
G = (np.clip((np.arange(H)/H-.48)/.32, 0, 1)**1.1*.8)[:, None, None].astype(np.float32)
ease = lambda x: (lambda u: u*u*(3-2*u))(min(1, max(0, x))); rng = np.random.default_rng(7); GR = [cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), .7)[..., None]*3 for _ in range(12)]
def kerja(x):  # satu adegan, satu proses
    s, a, z = x; o = open(f'{TMP}/{s}.raw', 'wb')
    if s in MULAI: fs = putar(s) if BARU and s in ('01', '10') else baca(K/f"{s}-{AMBIL.get(s, 'a')}.mp4")[MULAI[s]:]; fs = fs if s in ('01', '10') else fs[:z-a]; fs = fs if BARU else tempel(fs) if s == '08' and not BARU else ganti01(fs, latar(baca(K/'01-a.mp4')), n_=z-a) if s == '01' else ganti10c(fs, latar(baca(K/'01-a.mp4')), z-a) if s == '10' else fs
    else: fs = baca(M/f'edit/layar/shot-{s}.mp4'); fs = fs[:z-a] if s == '07' else fs
    assert len(fs) == z-a, (s, len(fs), z-a)
    for k, f in enumerate(fs):
        t = (a+k)/FPS; f = (cv2.resize(f, (W, H), interpolation=cv2.INTER_AREA if f.shape[1] > W else cv2.INTER_LANCZOS4) if f.shape[1] != W else f).astype(np.float32)
        if s in MULAI: f = f+GR[(a+k) % 12]
        if s == '10':
            f = f*(1-G*ease((t-E['teks'][0]+.05)/.7))
            for nm, al in (*((q, ease((t-E[q][0])/.35)*ease((E[q][1]-t)/.3)) for q in ('teks',)), ('logo', ease((t-E['logo'])/.6))): m = ov[nm][..., 3:]/255*al; f = f*(1-m)+ov[nm][..., :3]*m
        o.write(np.clip(f, 0, 255).astype(np.uint8).tobytes())
    o.close(); return z-a
TMP = tempfile.mkdtemp()
with multiprocessing.get_context('fork').Pool(5) as P_: n = sum(P_.map(kerja, J['shot'], 1))
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', str(M/'edit/audio.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'fast', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', sys.argv[1]], stdin=subprocess.PIPE)
for s, *_ in J['shot']:
    with open(f'{TMP}/{s}.raw', 'rb') as r: shutil.copyfileobj(r, p.stdin, 1 << 24)
shutil.rmtree(TMP)
p.stdin.close(); p.wait(); assert n == round(J['durasi']*FPS); print('frame', n)
