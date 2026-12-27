"""Samakan warna klip Omni (yang pelan-pelan meredup) dengan gambar kuncinya, memakai bagian ruangan yang diam."""
import cv2, numpy as np
def fitur(x):
    r=x.reshape(-1,3).astype(np.float32)/255;a,b,c=r.T;return np.stack([np.ones_like(a),a,b,c,a*a,b*b,c*c,a*b,b*c,a*c],1)
def pakai(f, M):  # sama dengan fitur(f)@M, lebih cepat
    x = f.astype(np.float32)/255; y = cv2.transform(x, M[1:4].T.copy())+cv2.transform(x*x, M[4:7].T.copy())+cv2.transform(x*x[..., [1, 2, 0]], M[7:10].T.copy())+M[0]; return np.clip(y*255, 0, 255).astype(np.uint8)
def topeng(kotak):  # bagian diam = 1
    m=np.ones((180,320),bool)
    for x,y,w,h in kotak:m[y//4:(y+h)//4+1,x//4:(x+w)//4+1]=False
    return m
def kecil(f):return cv2.GaussianBlur(cv2.resize(f,(320,180),interpolation=cv2.INTER_AREA),(0,0),1.5)
def ratakan(F,K,kotak):
    """samakan warna tiap frame dengan gambar kunci K memakai bagian yang diam; koefisien dihaluskan sepanjang waktu"""
    B=kecil(cv2.resize(K,(1280,720),interpolation=cv2.INTER_AREA)).reshape(-1,3).astype(np.float32)/255;m=topeng(kotak).ravel();I=np.zeros((10,3),np.float32);I[1,0]=I[2,1]=I[3,2]=1;R=np.eye(10,dtype=np.float32)*3
    Ms=[]
    for f in F:
        X=fitur(kecil(f));w=m.copy()
        for _ in range(3):
            A=X[w];M=I+np.linalg.solve(A.T@A+R,A.T@(B[w]-A@I));e=np.abs(X@M-B).max(1);w=m&(e<np.percentile(e[m],85))
        Ms.append(M)
    Ms=np.array(Ms);n=len(Ms);k=np.exp(-.5*(np.arange(-12,13)/5)**2);k/=k.sum();P=np.pad(Ms,((12,12),(0,0),(0,0)),'edge')
    S=[(P[i:i+25]*k[:,None,None]).sum(0) for i in range(n)];return [pakai(f,M) for f,M in zip(F,S)]
def cepat(F, s=7, polos=()):
    """frame rangkap dua: gabungkan pasangan frame jadi satu dengan blur gerak menurut aliran optik"""
    d = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); o = []; h, w = F[0].shape[:2]; X, Y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    for i, (a, b) in enumerate(zip(F[::2], F[1::2])):
        if i in polos: o.append(b); continue
        v = d.calc(cv2.cvtColor(b, cv2.COLOR_BGR2GRAY), cv2.cvtColor(a, cv2.COLOR_BGR2GRAY), None); v[np.hypot(v[..., 0], v[..., 1]) < 1.5] = 0; v = cv2.GaussianBlur(v, (0, 0), 3)
        r = sum(cv2.remap(b, (X+v[..., 0]*t).astype(np.float32), (Y+v[..., 1]*t).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).astype(np.float32) for t in np.linspace(0, 1, s, dtype=np.float32))/s; o.append(np.clip(r, 0, 255).astype(np.uint8))
    return o
def lentur(S, P, s=7):
    """ambil S pada posisi pecahan P (kecepatan boleh berubah halus). Frame antara dibuat dengan aliran optik dua arah; bila lebih cepat dari 1x, jarak ekstranya jadi blur gerak"""
    d = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); h, w = S[0].shape[:2]; X, Y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32)); A = {}
    g = lambda i: cv2.cvtColor(S[i], cv2.COLOR_BGR2GRAY); W_ = lambda f, v, t: cv2.remap(f, X+v[..., 0]*t, Y+v[..., 1]*t, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    def titik(p):
        i = int(np.floor(p+1e-6)); t = np.float32(p-i)
        if t < .02: return S[i].astype(np.float32)
        if i not in A: A[i] = [cv2.GaussianBlur(np.where(np.hypot(v[..., :1], v[..., 1:]) < .15, 0, v).astype(np.float32), (0, 0), 2) for v in (d.calc(g(i), g(i+1), None), d.calc(g(i+1), g(i), None))]
        a, b = A[i]; return W_(S[i], a, -t)*(1-t)+W_(S[i+1], b, -(1-t))*t
    o = []
    for k, p in enumerate(P):
        v = p-P[k-1] if k else 0; q = [p] if v < 1.05 else p-np.linspace(0, v-1, s); o.append(np.clip(sum(titik(x) for x in q)/len(q), 0, 255).astype(np.uint8))
    return o
def luruhkan(a, b, F, n=9, maks=8, atas=300):
    """sambungan halus: selisih posisi kecil antara a (frame terakhir klip lama) dan b (frame setara di klip baru) diluruhkan pada n frame pertama F. Kepala digeser utuh; buku (di atas baris 'atas') tidak ikut digeser"""
    v = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM).calc(cv2.cvtColor(a, cv2.COLOR_BGR2GRAY), cv2.cvtColor(b, cv2.COLOR_BGR2GRAY), None)
    m = np.hypot(v[..., 0], v[..., 1]); v[(m < .4) | (m > 14)] = 0; kep = cv2.blur(v[130:275, 400:485], (45, 45)); v[:atas] = 0; v[110:290, 390:495] = np.median(kep.reshape(-1, 2), 0); v = np.clip(cv2.GaussianBlur(v, (0, 0), 9), -maks, maks); h, w = v.shape[:2]; X, Y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32)); o = list(F)
    # beda warna halus (dihitung dari dinding dan latar yang sama di kedua frame) diluruhkan lebih lama
    e = a.astype(np.float32)-b; w1 = (np.abs(cv2.GaussianBlur(e, (0, 0), 2)).max(2) < 8).astype(np.float32)[..., None]; k1 = lambda x: cv2.GaussianBlur(cv2.resize(x, (320, 180), interpolation=cv2.INTER_AREA), (0, 0), 10)
    c = cv2.resize(k1(e*w1)/(k1(w1)[..., None]+.02), (w, h), interpolation=cv2.INTER_LINEAR); nw = min(24, len(o))
    for i in range(nw): u = (i+1)/(nw+1); o[i] = np.clip(o[i]+c*(1-u*u*(3-2*u)), 0, 255).astype(np.uint8)
    for i in range(min(n, len(o))):
        u = (i+1)/(n+1); k = np.float32(1-u*u*(3-2*u)); o[i] = cv2.remap(o[i], X+v[..., 0]*k, Y+v[..., 1]*k, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    return o
