# Review Putaran 22: Tadi Sudah Tertarik (`potongan-22.mp4`)

- **Video yang dinilai:** `edit/potongan-22.mp4` (30,0 dtk, 720 frame, 24 fps, 1280×720).
- **Pembanding:** `edit/potongan-21.mp4` (lulus di putaran 21).
- **Latar:** pemilik menemukan arah putar buku di akhir berlawanan dengan di awal. Hanya adegan pertama (`f0–83`, `0–3,5 dtk`) yang berubah.
- **Verifikasi kesamaan:** `f84+` identik dengan `potongan-21.mp4` (`diff = 0,00` pada `f84, 85, 100, 133, 300, 570, 585, 620, 670, 715`); audio `0–4 dtk` identik byte-per-byte (`max(|P22 − P21|) = 0,0`).
- **Cara cek:** ditonton langsung dengan audio (`read_file` `0–3,7 dtk` 6 fps), strip tepi depan buku mandiri Shot 1 vs Shot 10 (`spin_compare_s1_vs_s10.jpg`, `s1_old_vs_new_dir.jpg`), action sheet `f40–66` (`s1_decel_fall_40_66.jpg`), heatmap `diff×4` dan garis acuan di `f47` & `f54` (`s1_seam_pairs_47_54.jpg`), zoom 2× pipi/bawah buku `f44–58` (`s1_ghost_zoom_44_58.jpg`), zoom 4× bawah buku `f47–55` (`ghost_fin_zoom.jpg`), serta `phaseCorrelate` & region MAD `f0–75`.

---

## Ringkasan cepat

1. **Arah putar `f0–46` sudah sama dengan `f600–719`.** Diperiksa langsung dari strip frame tepi depan buku: pada `potongan-21` lama, `f0–15` bergerak **`kiri → kanan`** (berlawanan), sedangkan pada `potongan-22` baru, `f0–46` bergerak **`kanan → kiri`** — sama persis dengan Shot 10 (`f600–719`).
2. **Tidak ada pembalikan arah di `f44–62`**, dan jatuhnya tetap terasa teralihkan notifikasi (`~1,70 dtk` → lirik `f49–55` → jatuh `f56–57`).
3. **Akan tetapi, muncul 2 temuan `Wajib` dan 1 `Sebaiknya` pada segmen sambungan `f47–54`:**
   - Pada **`f49–53`** tampak jelas **artefak segitiga berwarna kulit** (sisa/duplikat ujung jari) menggantung di bawah buku tepat di kanan jari telunjuk asli, lalu hilang mendadak di `f54`.
   - Pada **`f46→47`** terjadi **lompatan gambar/bingkai/wajah/buku** yang nyata (`fram=3,21`, `5,6×` frame sekitar, `max=45`; `full=2,64`; `head=5,51`; `eyes=4,82`).
   - Pada **`f53→54`** buku melompat mendekati ujung hidung (`book diff` `3,48 → 7,52`) disertai garis tipis putih samar di atas tepi kiri buku dekat pipi/hidung.
   - **Putusan: `BELUM LOLOS`** (semua perbaikan bersifat **edit gratis / 0 kredit**).

---

## Hasil per poin penilaian

### 1. Arah putar `f0–46` vs `f600–719` (verifikasi mandiri)
- **`potongan-21` lama (`s1_old_vs_new_dir.jpg` kiri):** `f1` putih di kiri → `f2–5` melebar ke kanan → `f6` putih tersisa di kanan = **`kiri → kanan`** pada tepi depan.
- **`potongan-22` baru (`s1_old_vs_new_dir.jpg` kanan & `spin_compare_s1_vs_s10.jpg`):**
  - `f4` putih kiri (`0–35%`) / biru kanan → `f5–6` putih menyusut ke kiri (`0–15%`) / biru penuh di `f7` = **`kanan → kiri`**.
  - `f9` putih masuk dari kanan → `f10–12` putih penuh → `f13` putih kiri (`0–70%`) → `f14` (`0–45%`) → `f15` (`0–15%`) = **`kanan → kiri`**.
  - Shot 10 `f610–633` dan `f660–683`: putih dan biru pada tepi depan terus menyapu **`kanan → kiri`**.
- **Kesimpulan:** arah putar awal dan akhir **sudah serasi (`kanan → kiri`)**.

### 2. Perlambatan, pembalikan arah, dan sebab-akibat jatuh (`f44–62`)
- **Pembalikan arah:** **tidak ada.** Dari `f44` sampai `f48` tepi depan tetap `kanan → kiri`, melambat dan tertahan di tepi putih selama `~5 frame` (`f49–53`, `0,21 dtk`), lalu di `f54–57` mulai miring dan jatuh (`f68` menyentuh meja).
- **Kewajaran fisika & sebab-akibat:** notifikasi (`~1,70 dtk` / `f40,8`, sama dengan `potongan-21`) terdengar sebelum ia mulai bereaksi di `f49–55`, lalu fokus lepas dan buku miring/jatuh di `f56–57`. Ceritanya tetap jelas. Hanya saja penahanan datar `f49–53` sedikit terasa kaku karena terjepit di antara dua sambungan (`f47` dan `f54`) serta adanya artefak segitiga di bawah buku.

### 3. Sambungan `f47` dan `f54` + sisa bayangan (`s1_seam_pairs_47_54.jpg`, `ghost_fin_zoom.jpg`)

| Titik | `full` | `book` | `hand` | `head` | `eyes` | `fram` | `dBGR_wall` | Catatan visual |
|---|---:|---:|---:|---:|---:|---:|---|---|
| **`f46→47`** (`1,96 dtk`) | **2,64** | 7,05 | 3,75 | **5,51** | **4,82** | **3,21** | `(-0,4,-0,4,-0,8)` | Bingkai dinding loncat (`3,21` vs `0,57` & `0,69`, **`max=45`**), seluruh outline bingkai/rak/mata menyala di `diff×4`, buku loncat fase dari biru penuh ke ~65% putih dengan blur ganda tipis di tepi kiri, `cheek dy=-1,65 px`. |
| **`f49–53`** (`2,04–2,21 dtk`) | — | — | — | — | — | — | — | **Artefak segitiga berwarna kulit** (sisa ujung jari dari sumber lain) menggantung di bawah buku tepat di sebelah kanan jari telunjuk asli (mulai samar di `f48`, paling jelas `f50–53`), hilang mendadak di `f54`. |
| **`f53→54`** (`2,25 dtk`) | 1,81 | **7,52** | 4,25 | **6,91** | 4,74 | 1,39 | `(+0,5,+0,9,+0,7)` | Buku melompat lebih kiri mendekati ujung hidung (`book` naik `3,48 → 7,52`, `head` `4,52 → 6,91`); tampak garis putih tipis samar mencuat di atas tepi kiri buku dekat pipi/hidung pada `f54` (hilang di `f55`). |

### 4. Tontonan kecepatan normal (`0–3,7 dtk`)
- Pada `0–1,8 dtk` putaran terlihat mulus, cepat, dan sekarang searah dengan adegan penutup.
- Pada `~2,0–2,3 dtk` (`f47–54`), terasa sedikit kedutan ringan di `f47` dan adanya benda segitiga kecil di samping jari penopang sebelum buku jatuh (`f49–53`). Itu akan langsung terbaca sebagai artefak edit/AI bila diperhatikan oleh penonton maupun pemilik.
- Jatuhnya buku (`f57–72`) dan bunyi jatuh tetap pas seperti `potongan-21`.

---

## Daftar temuan

| # | Frame & waktu | Shot | Apa yang terlihat / terukur | Kenapa janggal | Tingkat | Perbaikan konkret & biaya |
|---|---|---|---|---|---|---|
| 1 | `f48–f53` (`2,00–2,21 dtk`), paling jelas `f49–53` | 1 | Potongan segitiga berwarna kulit (diduga sisa ujung jari dari mask/klip lama) menggantung di bawah tepi buku tepat di sebelah kanan jari telunjuk asli selama 5 frame berurutan, lalu hilang mendadak di `f54`. | Terlihat jelas sebagai jari ganda / serpihan menempel di bawah buku di zoom maupun bila diperhatikan pada kecepatan normal. | **Wajib** | Perbaiki mask/inpaint area bawah buku dan sekitar ujung jari pada `f48–53` (ambil latar dinding kuning bersih dari frame sekitar). **Edit gratis (0 kredit).** |
| 2 | `f46→47` (`1,92–1,96 dtk`) | 1 | Lompatan penuh antar-sumber: `full=2,64` (2× sekitar), `fram=3,21` (`5,6×` vs `0,57` & `0,69`, `max=45`), `head=5,51`, `eyes=4,82`, `cheek dy=-1,65 px`, `wall dBGR=(-0,4,-0,4,-0,8)`. Tepi kiri buku juga berganti fase cepat disertai blur ganda tipis. | Menyebabkan kedutan visual di mata, bingkai dinding, dan tepi buku tepat saat notifikasi mulai bekerja. | **Wajib** | Selaraskan posisi/crop dan warna dinding + bingkai (`warna.py`/grade) antara `f46` dan `f47`, lalu kunci latar dinding/bingkai statis di `f47+` (atau geser titik potong ke fase tepi buku yang lebih cocok). **Edit gratis (0 kredit).** |
| 3 | `f53→54` (`2,21–2,25 dtk`) | 1 | `book` melonjak `3,48 → 7,52`, `head` `4,52 → 6,91`, `wall dBGR=(+0,5,+0,9,+0,7)`; buku melompat lebih dekat ke ujung hidung disertai garis tipis putih samar di atas tepi kiri buku dekat pipi/hidung pada `f54` (hilang di `f55`). | Meninggalkan sisa garis bayangan tipis dekat pipi dan terasa seperti perpindahan kecil buku tepat sebelum jatuh. | **Sebaiknya** | Bersihkan garis tipis di atas tepi kiri buku `f54` dan samakan warna/posisi halus antara `f53` dan `f54`. **Edit gratis (0 kredit).** |
| 4 | `f49–53` (`2,04–2,21 dtk`) | 1 | Tepi depan buku tertahan putih datar ~`5 frame` (`0,21 dtk`) tepat sebelum `f54`. | Sedikit kaku di antara dua sambungan, meski masih wajar sebagai momen buku kehilangan putaran sebelum jatuh. | **Boleh** | Membaik otomatis jika #1–#3 dirapikan; tidak wajib diubah bila sudah mulus di kecepatan normal. |

## Tiga perbaikan paling berharga
1. Hapus artefak segitiga/ujung jari ganda di bawah buku pada `f48–53` (temuan #1).
2. Kunci bingkai/latar statis serta samakan posisi/warna di sambungan `f46→47` (temuan #2).
3. Bersihkan garis tipis putih dekat pipi/hidung dan haluskan transisi `f53→54` (temuan #3).

## Yang tidak bisa dinilai penuh
- Audio dan `f84–719` tidak direview ulang karena terverifikasi identik dengan `potongan-21.mp4`.

---

## Putusan

**BELUM LOLOS.**

Perbaikan terpenting — menyamakan arah putar awal (`f0–46`) dengan akhir (`f600–719`) menjadi **`kanan → kiri`** — **sudah berhasil dan terbukti dari frame**. Namun `f47–54` belum bersih: terdapat **artefak segitiga sisa ujung jari di bawah buku (`f48–53`)**, **lompatan bingkai/mata/buku di `f46→47`**, dan **garis tipis dekat pipi serta lompatan kecil buku di `f53→54`**. Semuanya dapat diperbaiki dengan **edit gratis (0 kredit)** tanpa membuat klip baru, lalu review ulang khusus `f42–58`.
