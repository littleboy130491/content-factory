"""Buku 3D untuk klip 720p yang dibuat TANPA buku (klip-720/01-a, 10-a): tidak ada yang perlu dihapus, tangan kiri di depan buku."""
from buku import *
import buku as B
def dinding(g, kanan):  # dinding di belakang telunjuk: garis lurus antara kolom bersih kiri dan kanan
    y0, y1, x0, x1 = 120, 262, 572, 700; o = g[y0:y1, x0:x1].astype(np.float32); a = cv2.GaussianBlur(g[y0:y1, x0-8:x0].astype(np.float32).mean(1), (1, 9), 0); b = cv2.GaussianBlur(kanan[y0:y1, x1:x1+8].astype(np.float32).mean(1), (1, 9), 0); u = np.linspace(0, 1, x1-x0)[None, :, None]; return (y0, y1, x0, x1), a[:, None]*(1-u)+b[:, None]*u
def lacak(fs, ref):
    o = []
    for g in fs:
        (y0, y1, x0, x1), w = dinding(g, ref); d = np.abs(cv2.GaussianBlur(g[y0:y1, x0:x1], (0, 0), 1).astype(np.float32)-w).max(2); r = d[:, :78] > 32; n = r.sum(1); j = int(np.argmax((n >= 7) & (np.roll(n, -4) >= 9))); q = np.nonzero(r[j+3:j+12])[1]; o.append((x0+np.median(q) if len(q) else np.nan, y0+j))
    return np.array(o, float)
def rapikan(q, buang=(), s=1.):
    x = np.arange(len(q)); ok = np.isfinite(q[:, 0]) & ~np.isin(x, buang); q = np.stack([np.interp(x, x[ok], q[ok, a]) for a in (0, 1)], 1)
    for a in (0, 1): q[:, a] = halus(cv2.medianBlur(q[:, a].astype(np.float32).reshape(-1, 1), 5).ravel(), s)
    return q
def aliran(fs):
    D = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); H, W = fs[0].shape[:2]; yy, xx = np.mgrid[:H, :W].astype(np.float32); G = lambda g: cv2.cvtColor(g, cv2.COLOR_BGR2GRAY)
    def f_(v):
        a = int(np.floor(v+1e-6)); u = v-a
        if u < .04: return fs[a].copy()
        A, C = fs[a], fs[a+1]; F1, F2 = D.calc(G(A), G(C), None), D.calc(G(C), G(A), None); r = lambda im, F, k: cv2.remap(im, xx-k*F[..., 0], yy-k*F[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype(np.float32); return np.clip(r(A, F1, u)*(1-u)+r(C, F2, 1-u)*u, 0, 255).astype(np.uint8)
    return f_
def goyang(g, tip, dx, dy, m=None):  # ujung jari dan tangan ikut berputar kecil menjaga keseimbangan; meluruh ke sekitarnya
    H, W = g.shape[:2]; yy, xx = np.mgrid[:H, :W].astype(np.float32); k = np.exp(-((xx-tip[0])**2/(2*38**2)+np.where(yy < tip[1], (yy-tip[1])/30, (yy-tip[1])/75)**2/2)).astype(np.float32); r = lambda a: cv2.remap(a, xx-np.float32(dx)*k, yy-np.float32(dy)*k, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    return r(g), (None if m is None else np.clip(r(m), 0, 1))
def depan(g, tip, R):  # sisi bawah buku terlihat: ujung jari berada di depannya sampai titik sentuh
    k = float(np.clip(-(R @ np.float32([0, 1, 0]))[2]/.03, 0, 1)); m = np.zeros(g.shape[:2], np.float32); x, y = int(round(tip[0])), int(round(tip[1]))
    if k: b = np.s_[y+1:y+26, x-15:x+16]; w = g[b].astype(np.float32); u = np.linspace(0, 1, 31)[None, :, None]; d = np.abs(w-(w[:, :3].mean(1, keepdims=True)*(1-u)+w[:, -3:].mean(1, keepdims=True)*u)).max(2); m[b] = np.clip((d-14)/18, 0, 1)*k
    return cv2.GaussianBlur(m, (0, 0), .7)
W01, T01 = 2.4, .4  # putaran/dtk, perlambatan; diukur dari rekaman orang memutar buku: ~3 putaran/dtk, miring 5-10 derajat, oleng ikut putaran
badan01 = lambda n: float(np.interp(n, [0, 28, 71], [0, 22.5, 65.5]))
def shot01(fs, n_=71):
    q = rapikan(lacak(fs, fs[60])); print('jari 01', q[[0, 20, 40, 65]].round(1).tolist()); f0_ = aliran(fs)
    am = lambda v: 2.6*min(1, max(0, (40-n01(v))/8)); n01 = lambda v: float(np.interp(v, [0, 22.5, 65.5], [0, 28, 71])); ph = lambda v: 2*np.pi*(W01*n01(v)/24-.5*T01*(n01(v)/24)**2)+.6; dq = lambda v: (am(v)*np.cos(ph(v)), .45*am(v)*np.sin(ph(v)))
    f_ = lambda v: goyang(f0_(v), [np.interp(v, np.arange(len(q)), q[:, a]) for a in (0, 1)], *dq(v))[0]; vv = np.arange(0, len(q)-1, .1); q2 = np.stack([np.interp(vv, np.arange(len(q)), q[:, a])+[dq(v)[a] for v in vv] for a in (0, 1)], 1)
    return ganti01(fs, None, w0=W01, turun=T01, n_=n_, polos=(f_, q2, lambda n: badan01(n), depan), oleng=4., sisa_=.8, rana=.65)
PUKUL = 17.4  # frame saat jari menyapu tepi depan buku
def shot10(fs, n=149, w0=2.3, turun=.12):
    """buku diam ditahan di sudut kanan; tangan kiri pindah ke depan lalu menyapu tepi depannya ke kanan (tangan 1,6 m/dtk di jarak 10 cm = 2,3 putaran/dtk), lalu jari menjaga putaran"""
    ref = np.median(fs[80:120:4], 0).astype(np.uint8); fs = [g.copy() for g in fs]
    for i, j, x in ((17, 16, 644), (18, 19, 664)):  # telunjuk kanan yang ikut bengkok selama satu frame
        m = np.zeros(fs[0].shape[:2], np.float32); m[150:252, 585:x] = 1; m = cv2.GaussianBlur(m, (0, 0), 3)[..., None]; fs[i] = np.clip(fs[i]*(1-m)+fs[j]*m, 0, 255).astype(np.uint8)
    fa = aliran(fs); fs = [fa(float(np.interp(i, [0, 21, 31, 41, 148], [0, 21, 38, 51, 158]))) if i > 21 else fs[i] for i in range(n)]
    q = rapikan(lacak(fs, ref), (17, 18)); print('jari 10', q[[0, 12, 20, 60, 120]].round(1).tolist()); e, Y, A0, P0, u = cocok10(); t0 = PUKUL/24
    TAU = 2.2/24; yw = lambda t: (lambda s: 360*(w0*(s*s/(2*TAU) if s < TAU else s-TAU/2)-.5*turun*s*s))(max(0, t-t0)); x = np.arange(n); am = lambda t: 2.4*min(1, max(0, (t*24-24)/14))*(1+.35*np.sin(1.9*t)); dq = lambda t: (am(t)*np.cos(np.radians(yw(t))+.4), .45*am(t)*np.sin(np.radians(yw(t))+.4)); tipf = lambda t: (np.interp(t*24, x, q[:, 0])+dq(t)[0], np.interp(t*24, x, q[:, 1])+2.5+dq(t)[1])
    def pose(t):
        y = yw(t); k = min(1, max(0, (t-.45)/.5)); g = 1-.65*k; c_ = (3.6+1.1*np.sin(2.3*t+.5))*min(1, max(0, (t-t0)/.5)); a = A0*g*np.cos(P0)+c_*np.cos(np.radians(y)+1); b = A0*g*np.sin(P0)+c_*np.sin(np.radians(y)+1); return pose10(Y+y, np.hypot(a, b), np.arctan2(b, a))
    w1, w2 = SAMPUL.copy(), KERTAS.copy(); SAMPUL[:] = w1+np.float32([8, 16, 19]); KERTAS[:] = w2*1.02; o = []
    for i, g in enumerate(fs):
        m = np.zeros(g.shape[:2], np.float32)
        if i < 40:  # tangan kiri di depan buku
            d = np.abs(cv2.GaussianBlur(g, (0, 0), .8).astype(np.float32)-cv2.GaussianBlur(ref, (0, 0), .8)); d = d.max(2); m = np.clip((d-16)/22, 0, 1); xb = {17: 644, 18: 660}.get(i, int(q[i, 0])+22); m[:, :xb] = 0; m = cv2.GaussianBlur(m, (0, 0), .7)
        g, m = goyang(g, q[i], *dq(i/24), m); m = np.maximum(m, depan(g, q[i]+np.array(dq(i/24)), pose(i/24))); G = 200; o.append(lapis(g, tipf, i/24, pose, geser=(0, 0), rana=.65, n=28, jari=cv2.copyMakeBorder(m, G, G, G, G, cv2.BORDER_CONSTANT)))
    SAMPUL[:] = w1; KERTAS[:] = w2; return o
