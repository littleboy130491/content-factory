"""Perbaikan adegan buku tanpa kredit: menutup sudut sampul yang gompal dan menghaluskan sambungan antar klip."""
import cv2, numpy as np
def utuh(f):  # siluet buku selalu cembung; lekukan di kanan atas diisi warna sampul
    B, G, R = [f[..., i].astype(int) for i in range(3)]; m = ((B > R-12) & (B > 70)).astype(np.uint8); m[:, :560] = 0; m[:300] = 0; m[395:] = 0; m[:, 850:] = 0
    lab, st = cv2.connectedComponentsWithStats(cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)))[1:3]; k = 1+st[1:, 4].argmax(); s = (lab == k).astype(np.uint8)
    # halaman putih ikut siluet
    w = ((R > 150) & (B > 120)).astype(np.uint8); w[:, :560] = 0; x0, y0, ww, hh, _ = st[k]; w[:y0] = 0; w[y0+hh+25:] = 0; w[:, x0+ww+60:] = 0
    lab, st = cv2.connectedComponentsWithStats(cv2.morphologyEx(s | w, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)))[1:3]; s = (lab == 1+st[1:, 4].argmax()).astype(np.uint8)
    p = cv2.findNonZero(s); h = np.zeros_like(s); cv2.fillConvexPoly(h, cv2.convexHull(p), 1)
    w = cv2.morphologyEx(w, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)); hal = np.where(w.any(0), w.argmax(0), 0).astype(float); xs = np.where(w.any(0))[0]; xs = xs[(xs > 640)]
    if len(xs) < 20: return f, 0
    gar = np.polyval(np.polyfit(xs[3:-6], hal[xs[3:-6]], 1), np.arange(f.shape[1]))-7  # tepat di atas garis gelap tepi sampul
    s0 = cv2.morphologyEx((lab == 1+st[1:, 4].argmax()).astype(np.uint8), cv2.MORPH_ERODE, np.ones((3, 3), np.uint8))
    yy = np.arange(f.shape[0])[:, None]; d = ((h == 1) & ((s0 == 0) | (f.mean(2) < 100)) & (yy < gar[None])).astype(np.uint8); d[:, :660] = 0; d[:, xs[-1]-4:] = 0; n = int(d.sum())
    c = np.median(f[y0+4:y0+12, 600:680].reshape(-1, 3), 0); a = cv2.GaussianBlur(cv2.dilate(d, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 1.3)[..., None]
    return np.clip(f*(1-a)+c*a, 0, 255).astype(np.uint8), n
def luluh(A, B, n=10):
    """A = frame sefase dari klip lama; B digeser halus mendekati A lalu kembali dalam n frame. Buku digeser kaku mengikuti jari."""
    g = lambda x: cv2.cvtColor(x, cv2.COLOR_BGR2GRAY); b = g(B[0]); F = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM).calc(b, g(A), None); h, w = b.shape
    t = np.minimum(np.hypot(cv2.Sobel(b, cv2.CV_32F, 1, 0), cv2.Sobel(b, cv2.CV_32F, 0, 1)), 80)+.5; t[275:405, 405:895] = 0; t[np.hypot(F[..., 0], F[..., 1]) > 14] = 0
    t[395:600, 690:860] = 0  # tangan kiri bergerak sendiri, bukan penunjuk geseran
    F = np.dstack([cv2.GaussianBlur(F[..., i]*t, (0, 0), 28)/(cv2.GaussianBlur(t, (0, 0), 28)+1e-3) for i in (0, 1)]); T = b[402:510, 575:682]; R = cv2.matchTemplate(g(A)[372:540, 545:712], T, cv2.TM_CCOEFF_NORMED); _, c, _, (px, py) = cv2.minMaxLoc(R); v = np.array([px-30., py-30.])  # jari dan kepalan tangan kanan
    print('cocok', round(c, 2))
    X, Y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32)); o = []
    kepal = np.exp(-(np.maximum(0, np.hypot(X-628, Y-455)-55)/50)**2)*np.clip((790-X)/100, 0, 1)
    Z = np.array(B); q = np.argsort(np.array([cv2.GaussianBlur(z[..., 2].astype(np.float32)-z[..., 0], (0, 0), 1.5) for z in Z]), 0)[-3:]; W = np.median(np.take_along_axis(Z, q[..., None], 0), 0).astype(np.uint8)  # dinding tanpa buku
    for i, f in enumerate(B):
        u = max(0, 1-(i+1)/(n+1)); u = u*u*(3-2*u)
        if not u: o.append(f); continue
        s = np.roll(buku(f, W), tuple(np.round(v[::-1]*u).astype(int)), (0, 1))  # siluet buku di tempat barunya: hanya buku yang kaku, bukan dagu, lampu, atau map
        asli = s.copy(); s[288:374, 640:858] = 1  # ujung kanan buku yang cokelat kena lampu; di belakangnya hanya dinding polos
        k = np.clip(cv2.GaussianBlur(cv2.dilate(s, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (21, 21))).astype(np.float32), (0, 0), 5)*1.2-.05, 0, 1)
        k = np.maximum(k, kepal).astype(np.float32)[..., None]; G = F*(1-k)+v*k
        z = cv2.remap(f, (X-G[..., 0]*u).astype(np.float32), (Y-G[..., 1]*u).astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
        z0 = z.astype(int); yb = np.where(asli.any(0), h-asli[::-1].argmax(0), 0)
        sisa = ((z0[..., 0] > z0[..., 2]-60) & (Y > 262) & (Y < yb[None]-8) & (X > 512)).astype(np.uint8); z = cv2.inpaint(z, cv2.dilate(sisa, np.ones((9, 9), np.uint8)), 5, cv2.INPAINT_TELEA)  # bayangan sampul di dinding
        c = cv2.warpAffine(f, np.float32([[1, 0, v[0]*u], [0, 1, v[1]*u]]), (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); m = cv2.GaussianBlur(cv2.dilate(asli.astype(np.float32), np.ones((5, 5), np.uint8)), (0, 0), 1.4)[..., None]
        o.append(np.clip(z*(1-m)+c*m, 0, 255).astype(np.uint8))
    print('geser jari px', v.round(1)); return o
def buku(f, dinding=None, latar=None):  # siluet cembung buku yang berputar
    B, G, R = [f[..., i].astype(int) for i in range(3)]; m = (((B > R-12) & (B > 75)) | ((R > 140) & (B > 115))).astype(np.uint8); m[:290] = 0; m[402:] = 0; m[:, :405] = 0; m[:, 895:] = 0
    if dinding is not None: z = (np.abs(f[290:402, 690:895].astype(int)-dinding[290:402, 690:895]).max(2) > 34); m[290:402, 690:895] |= z.astype(np.uint8)  # ujung halaman yang cokelat kena lampu
    if latar is not None: m[366:402] &= (np.abs(f[366:402].astype(int)-latar[366:402]).max(2) > 40).astype(np.uint8)  # map dan pot putih di rak bukan halaman buku
    lab, st = cv2.connectedComponentsWithStats(cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)))[1:3]; h = np.zeros_like(m)
    cv2.fillConvexPoly(h, cv2.convexHull(cv2.findNonZero((lab == 1+st[1:, 4].argmax()).astype(np.uint8))), 1); return h
def tenang(fs, mulai, P, reda=16):
    """Klip 10-p menyentak balik tiap 7 frame mulai frame 38 (badan ~5 px, jari lebih). fs[mulai] = P[38].
    Sejak itu tokoh, tangan, dan ruangan memakai P[37] yang bergerak halus; hanya bukunya diambil dari klip, sebagai benda kaku."""
    h, w = P[0].shape[:2]; g = lambda x: cv2.cvtColor(x, cv2.COLOR_BGR2GRAY); X, Y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    geser = lambda f, dx, dy: cv2.remap(f, (X-dx).astype(np.float32), (Y-dy).astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    def medan(a, b, n):  # gerak a ke b per frame, tanpa daerah buku
        A = g(a); F = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM).calc(A, g(b), None); t = np.minimum(np.hypot(cv2.Sobel(A, cv2.CV_32F, 1, 0), cv2.Sobel(A, cv2.CV_32F, 0, 1)), 80)+.5
        t[280:402, 405:895] = 0; t[np.hypot(F[..., 0], F[..., 1]) > 9] = 0; return np.dstack([cv2.GaussianBlur(F[..., i]*t, (0, 0), 28)/(cv2.GaussianBlur(t, (0, 0), 28)+1e-3) for i in (0, 1)])/n
    d = np.mean([medan(P[k], P[k-1], 6) for k in (45, 52, 59)], 0); e = medan(P[30], P[37], 7)  # d: gerak dalam satu putaran; e: gerak terakhir sebelum sentakan
    jari = lambda z: np.median(z[405:450, 585:660].reshape(-1, 2), 0); v, r = jari(d), jari(e); k = np.zeros((h, w), np.float32); k[280:415, 560:700] = 1; k = np.clip(cv2.GaussianBlur(k, (0, 0), 14)*1.2, 0, 1)[..., None]; e = e*(1-k)+r*k
    # dinding di belakang ujung kanan buku: per piksel, frame yang paling kuning
    Z = np.array([geser(P[37+i], d[..., 0]*(6-(i-1) % 7), d[..., 1]*(6-(i-1) % 7))[285:402, 535:900] for i in range(1, 22)]); u = np.argsort(np.array([cv2.GaussianBlur(z[..., 2].astype(np.float32)-z[..., 0], (0, 0), 1.5) for z in Z]), 0)[-5:]
    W = P[37].copy(); W[285:402, 535:900] = np.median(np.take_along_axis(Z, u[..., None], 0), 0)
    c = cv2.GaussianBlur(W, (0, 0), 1.2).astype(int); b = np.zeros((h, w), np.uint8); b[285:374, 690:868] = ((c[..., 2]-c[..., 0])[285:374, 690:868] < 125); b[366:374, 690:775] = 0; b = cv2.dilate(b, np.ones((9, 9), np.uint8)); W = cv2.inpaint(W, b, 5, cv2.INPAINT_TELEA)  # sisa ujung buku di dinding
    # dasar: P[37], daerah bukunya diisi dari frame lain saat dinding dan bajunya terlihat
    lubang = cv2.dilate(buku(P[37], W), np.ones((25, 25), np.uint8)); T = []; V = []
    for i in range(1, 22):
        s = 6-(i-1) % 7; f = geser(P[37+i], d[..., 0]*s, d[..., 1]*s); T.append(f); V.append(cv2.dilate(buku(f, W), np.ones((15, 15), np.uint8)) == 0)
    A = np.ma.array(np.array(T)[:, 270:420, 380:920], mask=~np.repeat(np.array(V)[:, 270:420, 380:920, None], 3, 3)); isi = P[37].copy(); med = np.ma.median(A, 0); kosong = np.zeros((h, w), np.uint8); kosong[270:420, 380:920] = np.ma.getmaskarray(med)[..., 0]
    isi[270:420, 380:920] = np.where(np.ma.getmaskarray(med), isi[270:420, 380:920], med.filled(0)).astype(np.uint8); isi[285:374, 605:900] = W[285:374, 605:900]; kosong[285:374, 605:900] = 0
    hb = buku(P[37], W); lubang = cv2.dilate(hb, np.ones((9, 25), np.uint8))
    for x in range(530, 800):  # tepat di bawah buku: jari (condong), pot, dan map diteruskan ke atas dari P[37], bukan dicampur dari frame lain
        c = np.where(hb[:, x])[0]
        if len(c) == 0: continue
        y1 = int(c.max())+6; y0 = max(y1-26, 372) if x > 700 else y1-26; ys = np.arange(y0, y1); mr = np.clip((700-x)/40, 0, 1)*.33; isi[ys, x] = P[37][y1+((y1-ys)*.2).astype(int), np.round(x-(y1-ys)*mr).astype(int)]; kosong[ys, x] = 0; lubang[y1:, x] = 0
    a = cv2.GaussianBlur(lubang.astype(np.float32), (0, 0), 1)[..., None]
    dasar = np.clip(P[37]*(1-a)+cv2.inpaint(isi, kosong, 5, cv2.INPAINT_TELEA)*a, 0, 255).astype(np.uint8)
    o = list(fs); q = 0.
    for n in range(mulai, len(fs)):
        i = n-mulai; u = max(0, 1-(i+1)/reda); q += u*u*(3-2*u)+.10*np.sin(i/9)*(1-u); s = 6-i % 7
        L = geser(dasar, e[..., 0]*q, e[..., 1]*q); dx, dy = v*s+r*q; f = geser(fs[n], dx, dy); m = cv2.GaussianBlur(cv2.dilate(buku(f, W, L).astype(np.float32), np.ones((7, 7), np.uint8)), (0, 0), 1.6)[..., None].clip(0, 1)
        o[n] = np.clip(L*(1-m)+f*m, 0, 255).astype(np.uint8)
    cv2.imwrite('/tmp/fs/c12/dasar.png', dasar); print('jari per frame', v.round(2), r.round(2), 'inpaint px', int(kosong.sum())); return o
def rata(f, dx):  # geser halus daerah kepala saja
    h, w = f.shape[:2]; X, Y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32)); m = np.exp(-((X-450)**2+(Y-165)**2)/(2*95**2))
    return cv2.remap(f, X-dx*m, Y, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
