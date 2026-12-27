"""Buku catatan 3D untuk shot 01 dan 10: badan kaku, punggung buku terlihat tiap putaran, blur gerak rana 180 derajat.
Dipakai susun.py. Coba sendiri: uv run --with opencv-python-headless --with numpy edit/buku.py"""
import cv2, numpy as np
f, Z = 1545., 193.; P, LB, TB = 21., 14.6, 1.7  # fokus px (lebar 1280), jarak cm, ukuran A5 cm
SAMPUL, KERTAS = np.float32([92, 80, 68]), np.float32([196, 212, 220])  # BGR
CAHAYA = np.float32([-.62, .55, .56]); CAHAYA /= np.linalg.norm(CAHAYA)
def kotak(x0, x1, y0, y1, z0, z1):
    v = np.float32([[x, y, z] for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)])
    return v, [((0, 1, 3, 2), (-1, 0, 0)), ((4, 6, 7, 5), (1, 0, 0)), ((0, 4, 5, 1), (0, -1, 0)), ((2, 3, 7, 6), (0, 1, 0)), ((0, 2, 6, 4), (0, 0, -1)), ((1, 5, 7, 3), (0, 0, 1))]
c = .2; h = TB/2; L, W = P/2, LB/2  # y ke atas; punggung buku di x = -W
BAGIAN = {'bawah': (kotak(-W, W, -h, -h+c, -L, L), SAMPUL), 'isi': (kotak(-W+.15, W-.35, -h+c, h-c, -L+.35, L-.35), KERTAS), 'atas': (kotak(-W, W, h-c, h, -L, L), SAMPUL), 'punggung': (kotak(-W-.12, -W+.15, -h+.05, h-.05, -L, L), SAMPUL)}
def rx(a): s, k = np.sin(a), np.cos(a); return np.float32([[1, 0, 0], [0, k, -s], [0, s, k]])
def ry(a): s, k = np.sin(a), np.cos(a); return np.float32([[k, 0, s], [0, 1, 0], [-s, 0, k]])
def rz(a): s, k = np.sin(a), np.cos(a); return np.float32([[k, -s, 0], [s, k, 0], [0, 0, 1]])
def gambar(R, tip, asal, ukuran, SS=2, geser=(0, 0)):  # geser None: tip adalah pusat buku
    """R: putaran badan ke kamera; tip: titik sentuh ujung jari (px); geser: titik sentuh relatif pusat buku (cm)"""
    w, hh = ukuran; im = np.zeros((hh*SS, w*SS, 3), np.uint8); al = np.zeros((hh*SS, w*SS), np.uint8); up = R @ np.float32([0, 1, 0]); sentuh = np.zeros(3, np.float32) if geser is None else R @ np.float32([geser[0], -h, geser[1]])
    bawah = up[2] < 0  # kamera melihat sisi bawah
    urut = ['atas', 'isi', 'bawah'] if bawah else ['bawah', 'isi', 'atas']; urut = urut+['punggung'] if (R @ np.float32([-1, 0, 0]))[2] > 0 else ['punggung']+urut
    for nm in urut:
        (v, sisi), warna = BAGIAN[nm]; q = (R @ v.T).T-sentuh; s = f/(Z-q[:, 2]); px = np.stack([tip[0]+q[:, 0]*s, tip[1]-q[:, 1]*s], 1); px = ((px-asal)*SS*16-8).round().astype(np.int32)
        for idx, n in sisi:
            m = R @ np.float32(n); t = q[list(idx)].mean(0)
            if m @ (np.float32([0, 0, Z])-t) <= 0: continue
            d = max(0, float(m @ CAHAYA)); k = .56+.58*d+.12*max(0, m[1]); col = warna*k
            if m[1] < -.5: col = col*np.float32([.72, .86, .98])  # pantulan hangat meja dan dinding
            if nm == 'isi': col = col*(.93 if abs(n[2]) else 1.)
            cv2.fillConvexPoly(im, px[list(idx)], np.clip(col, 0, 255).tolist(), cv2.LINE_AA, 4); cv2.fillConvexPoly(al, px[list(idx)], 255, cv2.LINE_AA, 4)
    return im, al
def putaran(t, w0, turun, yaw0=.6, gol=2.2, gol_naik=0., psi=1.0):
    """sudut putar, kemiringan goyang (derajat) dan arahnya pada detik t; kecepatan w0 (putaran/dtk) melambat oleh gesekan"""
    yaw = yaw0+2*np.pi*(w0*t-.5*turun*t*t); a = gol+gol_naik*t+.5*np.sin(5.1*t); return yaw, a, psi+2*np.pi*1.15*t
E_ = 4.
def R_dari(yaw, a, ps): A = np.radians(a); return rx(np.radians(-E_)) @ rz(A*np.cos(ps)) @ rx(A*np.sin(ps)) @ ry(yaw)
def lapis(F, tipf, t, pose, asal=None, ukuran=(330, 190), n=20, rana=.5, jari=None, lembut=1., geser=(.35, .25), bayang=0.):
    """tempel buku ke frame F (1280x720). tipf(t)->px, pose(t)->R"""
    c0 = np.array(tipf(t)); asal = np.round(c0-[ukuran[0]/2, ukuran[1]*.62]).astype(int); C = 0; A = 0
    for k in range(n):
        u = t+(k/(n-1)-.5)*rana/24; r = pose(u); im, al = gambar(r, tipf(u), asal, ukuran, geser=geser); al = al.astype(np.float32)[..., None]/255; C = C+im*al; A = A+al
    C, A = [cv2.resize(x/n, ukuran, interpolation=cv2.INTER_AREA).reshape(ukuran[1], ukuran[0], -1) for x in (C, A)]
    if lembut: C, A = [cv2.GaussianBlur(x, (0, 0), lembut).reshape(ukuran[1], ukuran[0], -1) for x in (C, A)]
    G = 200; F = cv2.copyMakeBorder(F, G, G, G, G, cv2.BORDER_REPLICATE); asal = asal+G; x0, y0 = asal; roi = F[y0:y0+ukuran[1], x0:x0+ukuran[0]].astype(np.float32); o = roi*(1-A)+C
    if bayang: b = cv2.GaussianBlur(np.roll(A[..., 0], (5, 1), (0, 1)), (0, 0), 4)[..., None]*bayang; o = roi*(1-b)*(1-A)+C  # bayangan kontak di meja
    if jari is not None: m = jari[y0:y0+ukuran[1], x0:x0+ukuran[0], None]; o = o*(1-m)+roi*m
    F[y0:y0+ukuran[1], x0:x0+ukuran[0]] = np.clip(o, 0, 255).astype(np.uint8); return F[G:-G, G:-G]
def baca(p):
    v = cv2.VideoCapture(str(p)); o = []
    while True:
        ok, x = v.read()
        if not ok: return o
        o.append(x)
def beda(g, bg):  # apa yang bukan dinding kosong, resolusi klip
    a, b = cv2.GaussianBlur(g, (0, 0), .8).astype(np.float32), cv2.GaussianBlur(bg, (0, 0), .8).astype(np.float32); return np.abs(a-b-np.median((a-b)[int(.05*len(a)):int(.3*len(a)), int(.03*a.shape[1]):int(.2*a.shape[1])].reshape(-1, 3), 0)).max(2)
def ujung(g, bg):  # ujung telunjuk tepat di bawah buku: baris pertama di bawah buku yang lebarnya hanya selebar jari
    s = g.shape[1]/640; m = beda(g, bg) > 16; x0, x1 = int(262*s), int(372*s); y0, y1 = int(62*s), int(125*s); lebar = m[y0:y1, x0:x1].sum(1); by = int(np.argmax(lebar > 34*s)); atas = by
    j = atas+int(np.argmax(lebar[atas+int(3*s):] < 15*s))+int(3*s); r = m[y0+j:y0+j+int(5*s), x0:x1]; xs = np.nonzero(r)[1]; return x0+np.median(xs), y0+j, y0+atas
def halus(a, s=1.6): r = int(4*s); k = np.exp(-.5*(np.arange(-r, r+1)/s)**2); return np.convolve(np.pad(a, r, mode='edge'), k/k.sum(), 'valid')
def bersih(g, bg, tip):  # hapus buku lama; jari dan rambut dibiarkan
    s = g.shape[1]/640; H, W = g.shape[:2]; d = beda(g, bg); m = np.zeros((H, W), np.float32); y0, y1, x0, x1 = int(50*s), int(tip[1]+1.0*s), int(248*s), int(380*s); m[y0:y1, x0:x1] = (d[y0:y1, x0:x1] > 7)
    n, lab, st, _ = cv2.connectedComponentsWithStats((m > 0).astype(np.uint8)); t = lab[int(tip[1]-4*s), int(tip[0])]  # hanya gumpalan buku
    a, b0, c0, d0 = [int(v*s) for v in (238, 74, 262, 88)]; putih = np.zeros((H, W), bool); putih[b0:d0, a:c0] = (d > 7)[b0:d0, a:c0] & (g[b0:d0, a:c0, 0] > 105) & (np.arange(b0, d0)[:, None] > 77*s); m = ((lab == t) | putih).astype(np.float32) if t else m; m = cv2.dilate(m, np.ones((int(5*s), int(5*s)))); m[y1:] = 0; m = cv2.GaussianBlur(m, (0, 0), .8*s)[..., None]
    k = np.median((g.astype(np.float32)-bg)[int(.05*H):int(.3*H), int(.03*W):int(.2*W)].reshape(-1, 3), 0); return np.clip(g*(1-m)+(bg+k)*m, 0, 255).astype(np.uint8)
def latar(fs):  # dinding tanpa buku: dari klip 01-a setelah buku jatuh; rambut di kanan bingkai foto diganti dinding baris yang sama
    b = np.median(fs[56:66], 0).astype(np.uint8); s = b.shape[1]/640; y0, y1, x0, x1 = (int(v*s) for v in (46, 150, 245, 298)); r = b[y0:y1, x0:x1].astype(np.float32); m = ((r[..., 1] < 140) | (r[..., 2]-r[..., 0] < 90)).astype(np.uint8)
    m = cv2.dilate(m, np.ones((int(7*s), int(7*s)))).astype(np.float32); m = cv2.GaussianBlur(m, (0, 0), 1.5*s); m[:, :int(3*s)] = np.maximum(m[:, :int(3*s)], m[:, int(3*s)][:, None]); k = b[y0:y1, x1:x1+int(8*s)].astype(np.float32).mean(1, keepdims=True); k = cv2.GaussianBlur(k, (1, 0), 0) if 0 else k
    a = b[int(38*s):int(46*s)].astype(np.float32).mean(0); a = a[x0:x1]-a[x1:x1+int(8*s)].mean(0); b[y0:y1, x0:x1] = np.clip(r*(1-m[..., None])+(k+cv2.GaussianBlur(a, (1, 31), 0)[None])*m[..., None], 0, 255); return b
def ganti10(fs, bg, w0=2.9, turun=.13):
    """shot 10: buku lama dihapus, buku 3D diputar di ujung jari yang dilacak"""
    q = np.array([ujung(g, bg) for g in fs], float); sk = 1280/fs[0].shape[1]; tx, ty = (halus(cv2.medianBlur(q[:, i].astype(np.float32).reshape(-1, 1), 5).ravel(), 1.4)*sk for i in (0, 1)); x = np.arange(len(fs)); o = []
    tipf = lambda t: (np.interp(t*24, x, tx), np.interp(t*24, x, ty)-1); pose = lambda t: R_dari(*putaran(t, w0, turun))
    for i, g in enumerate(fs): F = cv2.resize(bersih(g, bg, q[i]), (1280, 720), interpolation=cv2.INTER_LANCZOS4); o.append(lapis(F, tipf, i/24, pose))
    return o, q

UJUNG01 = {0: (314, 90.6), 2: (311.5, 90.6), 4: (308, 90.6), 6: (304.5, 89), 8: (307, 86), 10: (313, 88), 12: (308, 87), 14: (301, 87), 16: (296, 87), 18: (306.5, 86), 20: (306.5, 86.7), 22: (302, 88.6), 24: (298, 86.4), 26: (306.5, 86.4), 28: (311.5, 87.8), 30: (302, 86.4), 32: (300, 85.8), 34: (302.6, 86.4), 36: (307, 89), 38: (311.5, 91.4), 39: (313.7, 92), 40: (313, 93.7), 41: (320, 95), 42: (326.5, 99.5), 43: (333.5, 108), 44: (338, 114)}  # klip 01-b, px pada lebar 640
KOTAK01 = {44: (280, 10, 382, 132), 45: (282, 30, 388, 158), 46: (288, 58, 390, 178), 47: (298, 92, 392, 214), 48: (306, 134, 392, 252), 49: (314, 188, 392, 284), 50: (316, 205, 408, 292), 51: (308, 220, 420, 294), 52: (308, 230, 424, 300)}  # letak buku lama saat jatuh
SISA01 = {21: [(312, 90, 332, 105)], 22: [(309, 91, 332, 105)], 23: [(312, 90, 332, 105)], 47: [(294, 128, 322, 162)], 48: [(312, 140, 330, 192)]}  # tepi kertas buku lama yang warnanya mirip kulit
def kulit(g): b, gg, r = [cv2.GaussianBlur(g, (0, 0), .6)[..., i].astype(int) for i in range(3)]; return (r-b > 46) & (r > 95) & (r-gg > 22)
def bersih01(i, g, bg, bawah, f0):
    s = g.shape[1]/640; q = lambda *v: [int(round(x*s)) for x in v]; H, W = g.shape[:2]; B = bg.copy(); B[q(168)[0]:] = bawah[q(168)[0]:]; d = beda(g, B)
    x0, y0, x1, y1 = q(*KOTAK01.get(i, (248, 0, 384, UJUNG01[min(UJUNG01, key=lambda k: abs(k-i))][1]+9))); m = np.zeros((H, W), np.uint8); bb, rr = g[..., 0].astype(int), g[..., 2].astype(int)
    n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx((kulit(g) & (d > 14)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((int(4*s), int(4*s)))))
    tangan = cv2.dilate(np.isin(lab, [k for k in range(1, n) if st[k, 4] > 250*s*s]).astype(np.uint8), np.ones((int(2*s), int(2*s)))) > 0
    if i < 44: tangan[:int((min((v for v in UJUNG01.items()), key=lambda v: abs(v[0]-i))[1][1]-2)*s)] = False
    for a, b0, c0, d0 in SISA01.get(i, []): a, b0, c0, d0 = q(a, b0, c0, d0); tangan[b0:d0, a:c0] = False
    c = (d > 8) & ~tangan
    if i >= 49: c = c | ((d > 8) & (np.arange(H)[:, None] > 200*s))
    m[y0:y1, x0:x1] = c[y0:y1, x0:x1]; m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((int(2*s), int(2*s)))); m = cv2.dilate(m, np.ones((int(6*s), int(6*s)))); a, b0, c0, d0 = q(326, 90, 362, 114); m[b0:d0, a:c0] |= np.uint8(i < 41)
    if 49 <= i: a, b0, c0, d0 = q(306, 245, 440, 302); m[b0:d0, a:c0] = 1  # meja kosong dari frame 30-40
    if i < 41:
        for v in SISA01.get(i, []): a, b0, c0, d0 = q(*v); m[b0:d0, a:c0] = 1
    m[tangan & (np.arange(H)[:, None] < 200*s)] = 0; a = cv2.GaussianBlur(m.astype(np.float32), (0, 0), .9*s)[..., None]
    k = np.median((g.astype(np.float32)-bg)[int(.05*H):int(.3*H), int(.03*W):int(.2*W)].reshape(-1, 3), 0); o = g*(1-a)+(B+k)*a
    X0, Y0, X1, Y1 = q(446, 160, 562, 268); t = np.zeros((H, W), np.float32); t[Y0:Y1, X0:X1] = 1; t = cv2.GaussianBlur(t, (0, 0), 2*s)[..., None]; o = o*(1-t)+f0*t  # logo yang muncul di tutup laptop
    return np.clip(o, 0, 255).astype(np.uint8)
AKHIR = {'yaw': 3.7961, 'pusat': (702.7, 563.5), 'Q': np.float32([[.9998, .0196, -.0006], [-.019, .9645, -.2633], [-.0046, .2633, .9647]])}  # pose buku yang sudah diam di frame 57 klip 01-b
TERANG = (13, 21, 25)
LEPAS, TUMBUK, DIAM = 42., 48.45, 52.6  # frame shot: buku lepas dari jari, menyentuh meja, diam
def badan(n):  # frame shot -> frame klip 01-b: telunjuk tetap terangkat, ia terpaku ke layar; frame 41 ke atas tidak dipakai (tangan melempar)
    return float(np.interp(n, [0, 34, 48, 72], [2, 36, 40, 38]))
def ganti01(fs, bg, w0=1.45, turun=.2, n_=71, polos=None, oleng=1.3, sisa_=.45, rana=.5):
    """shot 01: ia menoleh karena notifikasi, putaran melambat, buku makin oleng lalu terpeleset sendiri; setelah diam dipakai buku asli klip (frame 57)"""
    sk = 1280/fs[0].shape[1]; K = sorted(UJUNG01); x = np.arange(80); xh = np.arange(0, 80, .125); tx, ty = (halus(np.interp([badan(v) for v in x], K, [UJUNG01[k][a] for k in K]), .9)*2 for a in (0, 1)) if not polos else (np.interp([polos[2](v) for v in xh], np.arange(len(polos[1]))*.1, polos[1][:, a]) for a in (0, 1)); f0 = np.median(fs[:9], 0).astype(np.uint8); bawah = np.median(fs[30:40], 0).astype(np.uint8)
    yk = AKHIR['yaw']; w = lambda n: w0*n/24-.5*turun*(n/24)**2; SISA = sisa_; yaw = lambda n: yk-SISA*(1-min(1, max(0, (n-TUMBUK)/(DIAM-TUMBUK))))**2+2*np.pi*(w(min(n, TUMBUK))-w(TUMBUK))
    hal = lambda v: (lambda u: u*u*(3-2*u))(min(1, max(0, v)))
    def Q(n):  # kemiringan tanpa putaran
        a = oleng+(8.8-oleng+(2 if polos else 0))*hal((n-28)/13); ps = 1+2*np.pi*1.2*LEPAS/24+yaw(n)-yaw(LEPAS);  # oleng ikut putaran badan buku
        A = np.radians(a); th = np.radians(27*max(0, (n-35)/(LEPAS-35))**2.2); return rx(np.radians(-E_)) @ rz(-th) @ rz(A*np.cos(ps)) @ rx(A*np.sin(ps))
    def pusat(n):  # px 1280
        q = Q(n); d = 3.2*max(0, (n-36)/(LEPAS-36))**2; v = q @ np.float32([d+.3*np.cos(yaw(n)), h, .3*np.sin(yaw(n))]); s = f/Z; return np.array([np.interp(n, xh if polos else x, tx)+v[0]*s, np.interp(n, xh if polos else x, ty)+4.5-v[1]*s])
    cL = pusat(LEPAS); vL = (pusat(LEPAS)-pusat(LEPAS-.6))/.6; cA = np.array(AKHIR['pusat']); T = TUMBUK-LEPAS; g_ = 7848/576; sasaran = cA-[9, 17]; vy = (sasaran[1]-cL[1]-.5*g_*T*T)/T; print('kecepatan lepas px/frame', vL.round(1), 'dipakai', round((sasaran[0]-cL[0])/T, 1), round(vy, 1))
    QA = AKHIR['Q']; QL = Q(LEPAS); ax = cv2.Rodrigues(QL.T @ QA)[0]
    U0 = 1-np.radians(13)/float(np.linalg.norm(ax))  # sisi depan menyentuh meja dulu, lalu rebah, memantul tipis, diam
    def sisa(n): return 1-hal((n-TUMBUK)/1.7) if n < TUMBUK+1.7 else .2*np.sin(np.pi*min(1, (n-TUMBUK-1.7)/(DIAM-TUMBUK-1.7)))
    def pose(t):
        n = t*24
        if n <= LEPAS: return Q(n) @ ry(yaw(n))
        u = (n-LEPAS)/(TUMBUK-LEPAS)*U0 if n < TUMBUK else 1-(1-U0)*sisa(n); return QL @ cv2.Rodrigues(ax*min(1, u))[0].astype(np.float32) @ ry(yaw(n))
    def pos(t):
        n = t*24
        if n <= LEPAS: return pusat(n)
        j = n-LEPAS
        if n < TUMBUK: return np.array([cL[0]+(sasaran[0]-cL[0])*j/T, cL[1]+vy*j+.5*g_*j*j])
        return cA+(sasaran-cA)*[(1-min(1, (n-TUMBUK)/(DIAM-TUMBUK)))**2, sisa(n)]
    o = []; w1, w2 = SAMPUL.copy(), KERTAS.copy(); sm = {}; H_, W_ = fs[0].shape[:2]; sc = W_/640; DIS = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    def bersih_(i):
        if i not in sm: sm[i] = bersih01(i, fs[i], bg, bawah, f0) if i < 53 else fs[i]
        return sm[i]
    def tubuh(v):  # frame klip pecahan: antara dua frame bersih digeser menurut gerak
        a = int(np.floor(v+1e-6)); u = v-a
        if u < .04: return bersih_(a)
        A, B = bersih_(a), bersih_(a+1); ga, gb = (cv2.cvtColor(q, cv2.COLOR_BGR2GRAY) for q in (A, B)); yy, xx = np.mgrid[:H_, :W_].astype(np.float32); F1, F2 = DIS.calc(ga, gb, None), DIS.calc(gb, ga, None)
        r = lambda im, F, k: cv2.remap(im, xx-k*F[..., 0], yy-k*F[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype(np.float32); return np.clip(r(A, F1, u)*(1-u)+r(B, F2, 1-u)*u, 0, 255).astype(np.uint8)
    kotak_ = lambda *v: (lambda t: (t.__setitem__((slice(int(v[1]*sc), int(v[3]*sc)), slice(int(v[0]*sc), int(v[2]*sc))), 1), cv2.GaussianBlur(t, (0, 0), 1.5*sc)[..., None])[1])(np.zeros((H_, W_), np.float32))
    meja, tutup = kotak_(296, 248, 440, 312), kotak_(446, 160, 562, 268)
    for i in range(n_):
        u = hal((i-45)/6); SAMPUL[:] = w1+u*np.float32(TERANG); KERTAS[:] = w2*(1+(.1 if polos else .3)*u)
        if polos: F = polos[0](polos[2](i)); j = cv2.copyMakeBorder(polos[3](F, (np.interp(i, xh, tx), np.interp(i, xh, ty)), pose(i/24)), 200, 200, 200, 200, cv2.BORDER_CONSTANT) if i < 38 else None; o.append(lapis(F, pos, i/24, pose, jari=j, ukuran=(330, 330), geser=None, rana=rana, n=28, bayang=.42*hal((i-48)/2.5))); continue
        g = tubuh(badan(i)).astype(np.float32)  # menyamai cahaya meja
        g = g*(1-meja)+fs[57]*meja if i > 52 else g; g = np.clip(g*(1-tutup)+f0*tutup, 0, 255).astype(np.uint8); F = cv2.resize(g, (1280, 720), interpolation=cv2.INTER_LANCZOS4)
        o.append(F if i > 52 else lapis(F, pos, i/24, pose, ukuran=(330, 330), geser=None, bayang=.42*hal((i-48)/2.5)))
    SAMPUL[:] = w1; KERTAS[:] = w2
    return o

UJUNG10 = {0: (312.5, 91.4), 8: (313, 91.6), 12: (315, 92.2), 16: (313.5, 92), 20: (310, 91), 24: (307, 89.8), 27: (305, 89.8)}  # klip 10-c; sesudahnya dilacak
AWAL10 = [*range(7), *range(5, 0, -1)]  # buku diam sedikit lebih lama sebelum disentil
URUT10 = [*AWAL10, *range(12), *range(18, 168)]  # frame 12-17 dibuang: jari menempel sementara buku klip berputar mustahil cepat; sentilannya jadi satu gerakan singkat
SENTIL = len(AWAL10)+12  # frame shot pertama dengan buku 3D
def bersih10(i, g, bg, tip, rambut):
    s = g.shape[1]/640; H, W = g.shape[:2]; q = lambda *v: [int(round(x*s)) for x in v]; yy, xx = np.mgrid[:H, :W]; d = beda(g, bg)
    y0, y1, x0, x1 = q(66, tip[1]+4, 251, 384); m = np.zeros((H, W), np.uint8); m[y0:y1, x0:x1] = d[y0:y1, x0:x1] > 7; m = cv2.dilate(m, np.ones(q(4, 4), np.uint8)); m[y1:] = 0; m[:, :q(249)[0]] = 0; m[(yy > (tip[1]+.5)*s) & (np.abs(xx-tip[0]*s) < 8*s)] = 0; m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), .7*s)[..., None]
    k = np.median((g.astype(np.float32)-bg)[int(.05*H):int(.3*H), int(.03*W):int(.2*W)].reshape(-1, 3), 0); o = g.astype(np.float32)
    c = ((d < 12) & (m[..., 0] < .01) & (yy < 150*s) & (xx > 246*s) & (xx < 400*s)).astype(np.float32); D_ = (o-bg-k)*c[..., None]; c = cv2.GaussianBlur(c, (0, 0), 9*s); k = k+cv2.GaussianBlur(D_, (0, 0), 9*s)/(c[..., None]+.02)  # beda cahaya setempat, supaya tambalan tidak bertepi
    if i < 26: m = m*np.clip((np.arange(W)/s-249)/9, 0, 1)[None, :, None]
    if rambut is not None:  # tepi rambut yang tertutup buku lama, dari frame terdekat yang bersih
        t = np.zeros((H, W), np.float32); a, b, c_, d_ = q(232, 76, 256, 93); t[b:d_, a:c_] = 1; t = cv2.GaussianBlur(t, (0, 0), 1.*s)[..., None]; o = o*(1-t)+rambut*t
    o = o*(1-m)+(bg+k)*m if i > 11 else o
    p = np.zeros((H, W), np.float32); a, b, c_, d_ = q(317, 166, 348, 195); r = o[b:d_, a:c_]; p[b:d_, a:c_] = cv2.dilate(((np.abs(r[..., 2]-r[..., 0]) < 42) & (r[..., 1] > 88) & (np.abs(bg[b:d_, a:c_].astype(int)-r).max(2) > 25)).astype(np.uint8), np.ones(q(2, 2), np.uint8)); p = cv2.GaussianBlur(p, (0, 0), .6*s)[..., None]; o = o*(1-p)+(bg+k)*p  # pot kembali terakota
    return np.clip(o, 0, 255).astype(np.uint8)
def pose10(sudut_, a, ps): A = np.radians(a); return rx(np.radians(-E_)) @ rz(A*np.cos(ps)) @ rx(A*np.sin(ps)) @ ry(np.radians(sudut_))
def cocok10():  # pose buku klip yang diam (frame 10): sudut kiri, sudut depan, sudut kanan relatif ujung jari (px 1280)
    T = np.float32([[-100, 5], [32, 0], [110, -2]]); best = (1e9,)
    for d in np.arange(0, 360, 1.):
        for a in np.arange(0, 5, .5):
            for ps in np.arange(0, 6.28, .4):
                R = pose10(d, a, ps)
                if (R @ np.float32([-1, 0, 0]))[2] > 0: continue
                v = np.float32([(x*W, -h, z*L) for x in (-1, 1) for z in (-1, 1)]); c_ = (R @ v.T).T-R @ np.float32([0, -h, 0]); k = f/(Z-c_[:, 2]); q = np.stack([c_[:, 0]*k, -c_[:, 1]*k], 1); u = q[[q[:, 0].argmin(), c_[:, 2].argmax(), q[:, 0].argmax()]]; e = np.abs((u-T)*[1, 2]).sum()
                if e < best[0]: best = (e, d, a, ps, u.round())
    return best
def ganti10c(fs, bg, n=149, w0=.8, turun=.13):
    """shot 10: buku diam di ujung jari, disentil tangan kiri, lalu berputar pelan dan makin lambat.
    Fisika: buku A5 k^2 = (21^2+14.6^2)/12 cm2; sudut buku disentil 0,64 m/dtk = 0,8 putaran/dtk; gesek ujung jari (mu .4, jari-jari kontak 1,7 mm) memperlambat 0,13 putaran/dtk tiap detik."""
    s = fs[0].shape[1]/640; N = len(fs); x = np.arange(N); q = np.array([ujung(g, bg)[:2] for g in fs], float)/s; K = sorted(UJUNG10)
    for a in (0, 1): q[:, a] = cv2.medianBlur(q[:, a].astype(np.float32).reshape(-1, 1), 5).ravel()
    q[:, 0] += 5; q[:28] = np.stack([np.interp(x[:28], K, [UJUNG10[k][a] for k in K]) for a in (0, 1)], 1); tx, ty = (halus(q[:, a], 1.6)*2 for a in (0, 1))
    e, Y, A0, P0, u = cocok10(); print('pose diam', e, Y, A0, P0, u.tolist()); t0 = (SENTIL-1)/24; yw = lambda t: -360*(w0*max(0, t-t0)-.5*turun*max(0, t-t0)**2)
    def pose(t):  # miring dudukan jari tetap, ditambah oleng kecil yang ikut berputar bersama buku
        y = yw(t); k = min(1, max(0, (t-t0)/.5)); g = 1-.6*k; a, b = A0*g*np.cos(P0), A0*g*np.sin(P0); c_ = .9*k; a += c_*np.cos(np.radians(y)+1); b += c_*np.sin(np.radians(y)+1); return pose10(Y+y, np.hypot(a, b), np.arctan2(b, a))
    U = np.array(URUT10[:n]); m = np.arange(n); tipf = lambda t: (np.interp(t*24, m, tx[U]), np.interp(t*24, m, ty[U])+2.5)
    ab = lambda g: cv2.cvtColor(g, cv2.COLOR_BGR2GRAY); X = [int(v*s) for v in (78, 135, 185, 235)]; ref = ab(fs[60])[X[0]:X[1], X[2]:X[3]]; P = int(6*s); ph = []
    for g in fs: mt = cv2.matchTemplate(ab(g)[X[0]-P:X[1]+P, X[2]-P:X[3]+P], ref, cv2.TM_CCOEFF_NORMED); ph.append(np.array(cv2.minMaxLoc(mt)[3])-P)
    w1, w2 = SAMPUL.copy(), KERTAS.copy(); rb = lambda g: g[int(77*s):int(92*s), int(238*s):int(253*s), 0]; ok = [j for j in range(N) if (rb(fs[j]) > 92).sum() < 3*s*s]; o = []; print('frame rambut bersih', len(ok), 'dari', N)
    for j_, i in enumerate(U):
        r = None
        if i not in ok: j = min(ok, key=lambda j: abs(j-i)+3*np.abs(ph[j]-ph[i]).sum()); dx, dy = ph[i]-ph[j]; r = cv2.warpAffine(fs[j], np.float32([[1, 0, dx], [0, 1, dy]]), (fs[j].shape[1], fs[j].shape[0]), borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
        b = cv2.resize(bersih10(i, fs[i], bg, q[i]*s, r if j_ >= SENTIL else None), (1280, 720), interpolation=cv2.INTER_LANCZOS4)
        if j_ >= SENTIL: SAMPUL[:] = w1+np.float32([8, 16, 19]); KERTAS[:] = w2*1.16; b = lapis(b, tipf, j_/24, pose, geser=(0, 0)); SAMPUL[:] = w1; KERTAS[:] = w2
        o.append(b)
    return o
