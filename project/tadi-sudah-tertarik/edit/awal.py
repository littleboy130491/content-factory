"""Shot 01: putaran 10-t yang dimainkan mundur disambung ke klip jatuh 01-c (dibuat dari gambar tercermin, lalu dicerminkan balik). Dipakai susun.py"""
import cv2, numpy as np
from warna import luruhkan
H, W = 720, 1280
def bidang(*p, s=1.5):  # topeng dari satu atau beberapa poligon, tepi dihaluskan
    m = np.zeros((H, W), np.float32)
    for q in p: cv2.fillPoly(m, [np.int32(q)], 1)
    return cv2.GaussianBlur(m, (0, 0), s)[..., None]
kotak = lambda a, b, c, d: [[a, b], [c, b], [c, d], [a, d]]
campur = lambda a, b, m: np.clip(a*m+b*(1-m), 0, 255).astype(np.uint8)
def pipi(f, c, m):  # tutup bekas ujung buku di tepi wajah f dengan wajah dan dinding dari frame c yang bersih, digeser mengikuti kepala
    k = lambda x: np.float32(cv2.cvtColor(x, cv2.COLOR_BGR2GRAY)); t = cv2.findTransformECC(k(f)[150:240, 400:540], k(c)[150:240, 400:540], np.eye(2, 3, dtype=np.float32), cv2.MOTION_EUCLIDEAN, (3, 80, 1e-6), None, 5)[1]
    t = np.float32(t); A = np.eye(3, dtype=np.float32); A[:2] = t; G = np.eye(3, dtype=np.float32); G[0, 2] = 400; G[1, 2] = 150; A = G@A@np.linalg.inv(G)
    return campur(cv2.warpAffine(c, A[:2], (W, H), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE), f, m)
KOTAK_C = [(370, 110, 510, 560), (900, 300, 240, 270)]  # bagian 01-c yang bergerak, untuk ratakan
def sambung(T, C):
    """T = 10-t frame 78-124 (47 frame), C = 01-c. Hasil 84 frame.
    Di 01-c buku baru berputar searah adegan akhir mulai frame 27. Sebelum itu dipakai 10-t mundur; tiga frame terakhirnya memakai kepala dan tangan C 24-26, hanya bukunya dari T."""
    lid = bidang([[903, 312], [1131, 300], [1131, 500], [1100, 552], [895, 552]], s=2); C = [campur(C[4], f, lid) for f in C]  # lampu hijau di laptop dihapus
    tepi = bidang(kotak(500, 222, 548, 268), s=1.5)
    bawah = [((612, 261.3), (640, 263.6), (665, 265)), ((612, 264.6), (640, 268.4), (665, 269)), ((612, 267), (640, 265.8), (665, 265.2))]  # sisi bawah buku T di sekitar jari; di bawahnya jari C
    def buku(g):
        x = np.arange(W); y = np.interp(x, [p[0] for p in g], [p[1] for p in g]); y[(x < 612) | (x > 665)] = 269; y = cv2.GaussianBlur(np.float32(y)[None], (0, 0), 1.5)[0]
        return bidang(kotak(526, 190, 920, 300), s=1.2)*np.clip((y+.7-np.arange(H)[:, None])/1.4, 0, 1)[..., None].astype(np.float32)
    R = [campur(T[2-i], pipi(C[24+i], C[27], tepi), buku(bawah[i])) for i in range(3)]
    L = bidang(kotak(-50, -50, W+50, 118), kotak(-50, -50, 368, 280), kotak(545, -50, W+50, 180), kotak(690, 306, W+50, 420), kotak(930, -50, W+50, 420), s=5); T = [campur(C[24], f, L) for f in T]  # latar yang diam dikunci
    return T[:2:-1]+luruhkan(T[3], R[0], R+C[27:43], atas=269)+C[44:59:2]+C[59:72]  # jatuh dipercepat dua kali supaya sesuai gravitasi; blur geraknya sudah ada di klip
