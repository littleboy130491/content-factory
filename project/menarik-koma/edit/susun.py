# /// script
# dependencies = ["opencv-python-headless","numpy"]
# ///
"""Susun potongan: insert layar dari edit/layar/, shot live-action dari klip-720/, website ditempel di shot 11, suara dari animatic.
Insert layar dibuat ulang dengan: node layar/rekam.mjs
uv run edit/susun.py keluaran.mp4
Beberapa bagian sekaligus (lebih cepat): bash edit/susun.sh keluaran.mp4"""
import cv2, numpy as np, json, subprocess, sys, pathlib
M = pathlib.Path(__file__).resolve().parent.parent; W, H, FPS = 1280, 720, 24
# detik awal yang diambil dari tiap klip
IN = {'01':0,'03':30/24,'04':0,'06':0,'08':0,'10':32/24,'11':0,'12':1.0,'15':0,'17':1.0,'19':0,'21':0,'23':0}
KLIP = {'03': '06'}  # reaksi setelah email memakai klip 06: penasaran, tanpa senyum
REGANG = {'23'}  # klip lebih pendek dari slotnya: diregangkan merata, frame antara dibuat dengan optical flow
d = json.load(open(M/'previz/shots.json'))
def baca(p):
    c = cv2.VideoCapture(str(p)); o = []
    while True:
        ok, f = c.read()
        if not ok: return o
        o.append(f)
def sudut(f):  # empat sudut layar laptop yang terang
    h, w = f.shape[:2]; g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY); x, y = int(w*.44), int(h*.62); r = np.median(g[y-9:y+9, x-9:x+9])
    m = cv2.erode((g > r*.72).astype(np.uint8), np.ones((3, 3))); _, lab = cv2.connectedComponents(m, connectivity=4)
    m = cv2.dilate((lab == lab[y, x]).astype(np.uint8)*255, np.ones((3, 3)))
    k = max(cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea); k = cv2.convexHull(k)
    for e in np.linspace(.01, .12, 40):
        a = cv2.approxPolyDP(k, e*cv2.arcLength(k, True), True)
        if len(a) == 4: break
    a = a.reshape(-1, 2).astype(float); s = a.sum(1); t = a[:, 0]-a[:, 1]
    return np.array([a[s.argmin()], a[t.argmax()], a[s.argmax()], a[t.argmin()]]), cv2.contourArea(k)
_d = (np.arange(W)[None]+.55*np.arange(H)[:, None])/W; PANTUL = (np.linspace(16, 5, W)[None]+11*np.exp(-((_d-.60)/.035)**2)+6*np.exp(-((_d-.68)/.016)**2))[..., None]*np.float32([1.04, 1, .96])  # cahaya ruangan yang memantul tipis di kaca
def tempel(fs):
    q, ar = zip(*[sudut(cv2.resize(f, (640, 360), interpolation=cv2.INTER_AREA)) for f in fs]); q = np.array(q); print('luas layar', round(min(ar)), round(max(ar)))
    x = np.arange(len(q)); q0 = q; q = np.stack([[np.polyval(np.polyfit(x, q[:, i, j], 4), x) for j in (0, 1)] for i in range(4)]).transpose(2, 0, 1)
    print('simpangan lacak maks px', round(float(np.abs(q-q0).max()), 1))
    home = cv2.imread(str(M/'edit/home.png')); hh, hw = home.shape[:2]; o = []
    for f, c in zip(fs, q):
        F = cv2.resize(f, (W, H), interpolation=cv2.INTER_LANCZOS4); z = (c*2); z = z + np.sign(z-z.mean(0))*4.2
        T = cv2.getPerspectiveTransform(np.float32([[0, 0], [hw, 0], [hw, hh], [0, hh]]), np.float32(z))
        small = cv2.GaussianBlur(home, (0, 0), 2.6); a = cv2.warpPerspective(small, T, (W, H), flags=cv2.INTER_AREA); m = cv2.warpPerspective(np.full((hh, hw), 255, np.uint8), T, (W, H), flags=cv2.INTER_AREA)
        m = cv2.GaussianBlur(m, (0, 0), 1.4)[..., None]/255.; L = cv2.GaussianBlur(cv2.cvtColor(F, cv2.COLOR_BGR2GRAY), (0, 0), 14).astype(float)[..., None]; shade = np.clip(L/235, .84, .96)  # sisakan gradasi cahaya layar asli
        o.append((F*(1-m)+np.clip(cv2.GaussianBlur(a, (0, 0), 1.35)*shade*.955+PANTUL, 0, 255)*m).astype(np.uint8))
    return o
def ambil(fs, T):  # frame pada posisi pecahan; hanya pasangan yang dipakai yang dihitung
    h, w = fs[0].shape[:2]; X, Y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32)); D = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); al = {}; o = []; g = lambda i: cv2.cvtColor(fs[i], cv2.COLOR_BGR2GRAY)
    for p in T:
        p = float(p); i = min(int(p), len(fs)-2); u = p-i
        if u < .02: o.append(fs[i]); continue
        if u > .98: o.append(fs[i+1]); continue
        if i not in al: al = {i: (D.calc(g(i), g(i+1), None), D.calc(g(i+1), g(i), None))}
        A, B = al[i]
        a = cv2.remap(fs[i], X-u*A[..., 0], Y-u*A[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); b = cv2.remap(fs[i+1], X-(1-u)*B[..., 0], Y-(1-u)*B[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
        o.append(cv2.addWeighted(a, 1-u, b, u, 0))
    return o
def regang(fs, n): return ambil(fs, [k*(len(fs)-1)/(n-1) for k in range(n)])
def masker_dinding(f):  # dinding abu-abu: tersambung dari titik di kanan atas tokoh, kroma rendah, di atas plint
    h, w = f.shape[:2]; L, a, b = cv2.split(cv2.cvtColor(cv2.GaussianBlur(f, (0, 0), 1.2).astype(np.float32)/255, cv2.COLOR_BGR2Lab))
    m = ((L > 17) & (L < 72) & (np.abs(a) < 7) & (b < 5) & (b > -9.5)).astype(np.uint8); m[int(h*.735):] = 0
    m = cv2.erode(m, np.ones((5, 5))); _, lab = cv2.connectedComponents(m, connectivity=4); m = (lab == lab[int(h*.2), int(w*.6)]).astype(np.uint8)
    return cv2.erode(cv2.dilate(m, np.ones((5, 5))), np.ones((3, 3)))
def dinding(fs):  # ratakan hanya kanal a/b; terang gelapnya tidak disentuh
    h, w = fs[0].shape[:2]; X, Y = np.meshgrid(np.linspace(0, 1, w), np.linspace(0, 1, h)); R = np.clip(np.maximum((X-.385)/.05, (.26-Y)/.05), 0, 1).astype(np.float32); o = []  # R: jauhi kepala dan bahu kiri
    for f in fs:
        m = (R > 0)*masker_dinding(f).astype(np.float32); T = cv2.cvtColor(f.astype(np.float32)/255, cv2.COLOR_BGR2Lab); q = cv2.GaussianBlur(m, (0, 0), 55)+1e-4; al = cv2.GaussianBlur(m, (0, 0), 1.5)*m*R
        for c in (1, 2): T[..., c] += (cv2.GaussianBlur(T[..., c]*m, (0, 0), 55)/q-T[..., c])*al
        o.append(np.clip(cv2.cvtColor(T, cv2.COLOR_Lab2BGR)*255+.5, 0, 255).astype(np.uint8))
    return o
TEMPO = {  # frame klip yang tampil di tiap langkah shot (klip 720p)
    '01': [20*i/32 for i in range(32)]+[20+i for i in range(52)],  # bekerja tenang sedikit lebih lama, lalu notifikasi
    '03': [52-26.5*(1-np.cos(np.pi*i/52))/2 for i in range(53)],  # klip 06 diputar mundur: membaca serius, berkedip, lalu alis naik dan wajah lebih cerah
    '06': [47, 48, 49]+[50+21*i/44 for i in range(45)],  # bagian netral, tanpa senyum
    '04': [26+1.1*i for i in range(36)],  # mengetik dari samping
    '21': [47+1.0*i for i in range(24)],
    '19': [27+1.1*i for i in range(36)],  # tangan turun ke pangkuan, bersandar, senyum
    '08': [31+.3*i for i in range(11)]+[35.2+1.25*i for i in range(13)],  # lewati gestur pintasan, langsung mengetik
    '15': [19, 20, 21.2, 22.5, 24, 25.5, 27, 28.4, 29.6, 30.6, 31.4, 32, 32.4, 32.7, 32.9, 33, 33, 33, 33]}  # usapan melambat lalu diam
def tempo(fs, T, n): return ambil(fs, np.interp(np.linspace(0, len(T)-1, n), range(len(T)), T))
ACUAN_B = None
SAMA = {'10': (1.03, 1.05, 1.09), '17': (1, .97, .94)}  # BGR: wajah shot 10 sedikit naik dan hangat, shot 17 sedikit turun
def titik_b(fs):  # kamera B: median dinding di kanan tokoh dan median kemeja di dada
    h, w = fs[0].shape[:2]; m = lambda f, a, b, c, d: np.median(f[int(h*a):int(h*b), int(w*c):int(w*d)].reshape(-1, 3), 0)
    return np.mean([(m(f, .1, .4, .82, .97), m(f, .78, .93, .4, .68)) for f in fs[::6]], 0)
def warna_b(fs, j, n, kuat=1):  # shot 06, 10, 17: samakan dinding dan kemeja ke shot 03 supaya terang dan suhunya satu ruangan
    global ACUAN_B
    if ACUAN_B is None: ACUAN_B = titik_b(warna(baca(M/'klip-720/shot-03.mp4'), '03')[24:])
    r = titik_b(fs[j:j+n]); A = np.stack([ACUAN_B[0], r[1]+(ACUAN_B[1]-r[1])*kuat]); print('dinding, kemeja', r.round(), '->', A.round()); x = np.arange(256, dtype=float); lut = []
    for k in range(3):
        y = np.interp(x, [0, r[0, k], r[1, k], 255], [0, A[0, k], A[1, k], 250]); y = np.convolve(np.pad(y, 24, mode='reflect', reflect_type='odd'), np.hanning(49)/np.hanning(49).sum(), 'valid'); lut.append(y)
    lut = np.clip(np.stack(lut, 1), 0, 255).astype(np.uint8).reshape(256, 1, 3)
    return [cv2.LUT(f, lut) for f in fs]
def cahaya_layar(fs, j):  # shot 10: halaman putih berganti ke hero gelap 0,3 detik setelah shot mulai
    h, w = fs[0].shape[:2]; X, Y = np.meshgrid(np.linspace(0, 1, w), np.linspace(0, 1, h)); m = np.clip(1.25-np.hypot((X-.5)/.2, (Y-.72)/.5), 0, 1)[..., None]; m = m*m*(3-2*m); o = []
    for i, f in enumerate(fs):
        u = ease(((i-j)/FPS-.25)/.4); g = np.array([1.17, 1.13, 1.09])*(1-u)+np.array([.9, .9, .915])*u; o.append(np.clip(f*(1+(g-1)*m), 0, 255).astype(np.uint8))
    return o
def pulpen(fs):  # shot 23: pulpen di buku catatan, diambil dari gambar yang diedit; kamera shot ini diam
    A = cv2.imread(str(M/'edit/pulpen.jpg')).astype(np.float32); B = cv2.imread(str(M/'refs/keyframe/shot-23.png')).astype(np.float32); h, w = fs[0].shape[:2]
    m = np.zeros(A.shape[:2], np.uint8); cv2.fillPoly(m, [np.int32([[0, 752], [50, 706], [66, 706], [71, 720], [12, 764], [0, 764]])], 255); m = cv2.GaussianBlur(m, (0, 0), 1.5)[..., None]/255.
    r = 1+(np.clip(A/np.maximum(cv2.GaussianBlur(B, (0, 0), 4), 1), .1, 1.05)-1)*m; T = np.float32([[w/1600, 0, -15*w/1600], [0, h/900, 5.5*h/900]])
    r = cv2.warpAffine(cv2.GaussianBlur(r.astype(np.float32), (0, 0), 1.3), T, (w, h), flags=cv2.INTER_AREA, borderValue=(1, 1, 1)); return [np.clip(f*r, 0, 255).astype(np.uint8) for f in fs]
TELAPAK = np.array([[0, 368, 314], [8, 369, 315], [16, 366, 320], [24, 369, 322], [32, 372, 322], [40, 375, 325], [48, 376, 332], [56, 380, 335], [72, 377, 334]], float)
def telapak(fs):  # shot 11: badan laptop yang terang di sela jari terbaca seperti mouse; beri bayangan tangan
    h, w = fs[0].shape[:2]; X, Y = np.meshgrid(np.arange(w), np.arange(h)); o = []
    for i, f in enumerate(fs):
        x, y = [np.interp(i, TELAPAK[:, 0], TELAPAK[:, k]) for k in (1, 2)]; r = np.hypot((X-x)/25, (Y-y)/13); e = np.clip((1.25-r)/.5, 0, 1)
        g = cv2.GaussianBlur(f, (0, 0), .8).astype(float); kulit = np.clip((g[..., 2]-g[..., 0]-14)/22, 0, 1); a = cv2.GaussianBlur((e*(1-kulit)).astype(np.float32), (0, 0), .8)[..., None]
        L = g.mean(2, keepdims=True); o.append(np.clip(f*(1-a*np.clip(1-112/np.maximum(L, 1), 0, .5)), 0, 255).astype(np.uint8))
    return o
def jendela(fs):  # shot 11: celah jendela terang di kanan atas kepala ditutup warna dinding di sebelahnya
    o = []
    for f in fs:
        L = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY); m = np.zeros(L.shape, np.uint8); m[:110, 960:1230] = (L[:110, 960:1230] > 176)
        if m.sum() < 12: o.append(f); continue
        m = cv2.GaussianBlur(cv2.dilate(m, np.ones((7, 7))).astype(np.float32), (0, 0), 1.6)[..., None]; w = np.median(f[10:70, 1235:1275].reshape(-1, 3), 0)
        o.append(np.clip(f*(1-m)+np.minimum(f, w)*m, 0, 255).astype(np.uint8))
    return o
def wajah10(fs):  # shot 10: wajah terlalu terang dan pucat dibanding shot 3, 6, 17
    h, w = fs[0].shape[:2]; X, Y = np.meshgrid(np.linspace(0, 1, w), np.linspace(0, 1, h)); m = np.clip(1.35-np.hypot((X-.5)/.17, (Y-.42)/.36), 0, 1)[..., None]; m = m*m*(3-2*m)
    return [np.clip(f*(1+(np.array([.76, .8, .87])-1)*m), 0, 255).astype(np.uint8) for f in fs]
def warna(fs, s):  # samakan rata-rata dengan frame pembuka yang disetujui
    k = cv2.imread(str(M/f'refs/keyframe/shot-{s}.png')).reshape(-1, 3).mean(0); r = np.mean([f.reshape(-1, 3).mean(0) for f in fs[len(fs)//3::6]], 0)
    g = np.clip(k/r, .8, 1.3); print(s, 'gain BGR', g.round(2)); lut = np.stack([np.clip(np.arange(256)*x, 0, 255) for x in g], 1)
    return [cv2.LUT(f, lut.astype(np.uint8).reshape(256, 1, 3)) for f in fs]
OV = [(o, cv2.resize(cv2.imread(str(M/f'edit/ov{i}.png'), cv2.IMREAD_UNCHANGED), (W, H), interpolation=cv2.INTER_AREA).astype(float)) for i, o in enumerate(d['overlays'])]
for o, im in OV:
    if o['kind'] == 'brand': im[..., :3] = 255  # tepi logo tetap putih setelah diperkecil
GELAP = (np.clip((np.arange(H)/H-.62)/.22, 0, 1)**1.3)[:, None]*(.5+.26*np.clip((.62-np.arange(W)/W)/.2, 0, 1))[None]; GELAP = GELAP[..., None]  # teks pembuka melewati gelas putih
ease = lambda x: (lambda u: u*u*(3-2*u))(min(1, max(0, x)))
rng = np.random.default_rng(7); GR = [cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), .7)[..., None]*3.2 for _ in range(12)]
BAG = sys.argv[2:]  # nomor shot yang dirender; kosong = semua, dengan suara
SUARA = [] if BAG else ['-i', str(M/'edit/audio.wav'), '-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '192k']
cmd = ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', *SUARA, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', sys.argv[1]]
p = subprocess.Popen(cmd, stdin=subprocess.PIPE); n = 0; total = round(d['duration']*FPS)
for i, s in enumerate(d['shots']):
    a = round(s['start']*FPS); b = total if i == len(d['shots'])-1 else round(d['shots'][i+1]['start']*FPS)
    if BAG and s['id'] not in BAG: continue
    if s['setup'] == 'F':
        fs = baca(M/f"edit/layar/shot-{s['id']}.mp4"); assert len(fs) == b-a, f"shot {s['id']}: {len(fs)} frame, seharusnya {b-a}"
        fs = [cv2.resize(f, (W, H), interpolation=cv2.INTER_AREA) for f in fs]
    else:
        kl = KLIP.get(s['id'], s['id']); c = baca(M/f"klip-720/shot-{kl}.mp4"); j = round(IN[s['id']]*FPS); c = warna(c, kl); c = tempel(jendela(c)) if s['id'] == '11' else c
        if kl in ('06', '10', '17'): c = warna_b(c, 28 if kl == '06' else j, b-a, .45 if s['id'] == '10' else 1)  # shot 10: penuh membuat wajah datar
        if s['id'] == '10': c = cahaya_layar(c, j)
        if s['id'] in SAMA: c = [np.clip(f*np.array(SAMA[s['id']]), 0, 255).astype(np.uint8) for f in c]
        if s['id'] == '23': c = c
        if s['id'] in TEMPO: c = tempo(c, TEMPO[s['id']], b-a); j = 0
        if s['id'] in REGANG: c = regang(c[j:], b-a); j = 0
        fs = c[j:j+b-a]; kurang = b-a-len(fs)
        if kurang: print(s['id'], 'kurang', kurang, 'frame'); fs += [fs[-1]]*kurang
    for k, f in enumerate(fs):
        t = (a+k)/FPS; f = cv2.resize(f, (W, H), interpolation=cv2.INTER_LANCZOS4) if f.shape[1] != W else f; f = f.astype(np.float32)
        if s['setup'] != 'F':
            f = f+GR[(a+k) % 12]
            for o, im in OV:
                if o['start'] <= t < o['end']:
                    fd = .35 if o['kind'] == 'pov' else .7 if o['kind'] == 'judul' else .22; al = ease((t-o['start'])/fd)*(1 if o['end'] >= d['duration'] else ease((o['end']-t)/fd)); m = im[..., 3:]/255*al; f = f*(1-al*GELAP*(.8 if o['kind'] == 'judul' else 1)) if o['kind'] in ('pov', 'judul') else f; f = f*(1-m)+im[..., :3]*m
        p.stdin.write(np.clip(f, 0, 255).astype(np.uint8).tobytes()); n += 1
p.stdin.close(); p.wait(); print('frame', n, 'dari', total); assert BAG or n == total
