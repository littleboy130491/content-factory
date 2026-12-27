# Review Putaran 7: Tadi Sudah Tertarik (Evaluasi 720p & Wajah Bible)

- **Video yang dinilai:** `edit/potongan-8.mp4` (30,0 dtk, 1280×720, 24 fps, AAC stereo).
- **Patokan wajah:** `refs/acuan/wajah.jpg` (dibandingkan langsung, bukan antar shot saja).
- **Cakupan:** lanjutan `review/putaran-6.md`, memeriksa ketat 4 klip 720p baru (Shot 1, 3, 5, 10), kesinambungan terhadap Shot 8 yang masih 360p, buku 3D Shot 1 & Shot 10, batas tangan & telunjuk kanan di `24,50–24,58 dtk`, kecepatan putar terukur, teks penutup baru (`24,8` & `25,5 dtk`), dan anatomi tangan/artefak AI.
- **Acuan bukti:** `review/frame-8/` (`semua.jpg`, `wajah.jpg`, `shot-01.jpg`, `shot-10.jpg`), ekstraksi 24 fps penuh untuk Shot 1, 3, 5, 10, zoom ultra-rapat telunjuk kanan `24,415–24,665 dtk`, kisi rotasi buku, penggaris jatuh `50 px`, perbandingan Shot 1/3/8, timing teks 10 fps, dan cek audio/cut `ffmpeg`.

---

## Ringkasan cepat

Peningkatan kualitas ke **720p** sangat terasa. Wajah tokoh di **awal, tengah, dan akhir Shot 1, 3, 5, dan 10** kini sangat cocok dengan `refs/acuan/wajah.jpg` — jauh lebih konsisten dibanding putaran sebelumnya. Di Shot 10, **lompatan 6 frame tangan kiri dari `potongan-7` sudah hilang total**: dorongan tangan kiri kini mulus, searah putaran buku, batas tangan di depan buku bersih, dan telunjuk kanan utuh 100%.

Tidak ada temuan **Wajib**. Ada **1 saran Sebaiknya** (durasi kalimat kedua teks penutup kini ~1,7 dtk, sedikit ketat) dan beberapa catatan **Boleh dibiarkan**.

---

## Pemeriksaan 6 poin utama

### 1. Wajah dibanding `refs/acuan/wajah.jpg`
- **Shot 1 (`0,00–2,96 dtk`, awal/tengah/akhir):** sangat cocok — bentuk wajah, mata, alis, hidung lurus, rahang, telinga, potongan dan belahan rambut, warna kulit, usia, serta kaus polo navy sesuai foto bible.
- **Shot 3 (`4,33–5,54 dtk`):** sangat cocok — proporsi wajah, hidung, rahang, alis, dan rambut sesuai bible.
- **Shot 5 (`11,63–12,75 dtk`):** paling tajam dan paling identik dengan `refs/acuan/wajah.jpg` (mata, alis, hidung, bibir, dagu, rambut, ekspresi penasaran).
- **Shot 10 (`23,79–30,00 dtk`):** konsisten dari awal hingga akhir; ekspresi tenang/datar dengan kedipan alami (tidak beku, tidak senyum berlebihan).
- **Shot 8 (`19,58–21,08 dtk`, dari belakang):** warna/potongan rambut, profil rahang, bentuk telinga, dan kerah polo navy cocok dengan tokoh bible.

### 2. Shot 1 (`0,00–2,96 dtk`) — Buku 3D, jatuh, pendaratan, dan buku diam
- **Kecepatan & arah putar (`0,00–1,58 dtk`):** berputar searah jarum jam (dari atas), melambat halus:
  - `0,17 → 0,50 dtk` (`B → W`, `0,5 rev`): **`~1,50 putaran/dtk`**
  - `0,50 → 0,88 dtk` (`W → B`, `0,5 rev`): **`~1,35 putaran/dtk`**
  - `0,88 → 1,29 dtk` (`B → W`, `0,5 rev`): **`~1,22 putaran/dtk`**
  - `1,29 → 1,58 dtk` (`W → mendekati B`): **`~1,1–1,2 putaran/dtk`**
- **Oleng & lepas (`1,58–1,79 dtk`):** miring bertahap (`~3° → 10° → 18° → 25°`), lepas bersih dari telunjuk di `1,792 dtk` (`f044`).
- **Jatuh bebas (penggaris `50 px`, `1,792–2,083 dtk`):**
  - `f044` (`1,792 dtk`): `y ≈ 230 px`
  - `f045` (`1,833 dtk`): `y ≈ 260 px` (`Δy ≈ +30 px`)
  - `f046` (`1,875 dtk`): `y ≈ 300 px` (`Δy ≈ +40 px`)
  - `f047` (`1,917 dtk`): `y ≈ 355 px` (`Δy ≈ +55 px`)
  - `f048` (`1,958 dtk`): `y ≈ 430 px` (`Δy ≈ +75 px`)
  - `f049` (`2,000 dtk`): `y ≈ 520 px` (`Δy ≈ +90 px`)
  - `f050` (`2,042 dtk`): sisi kanan menyentuh meja (`y ≈ 565 px`, kiri ~15°)
  - `f051` (`2,083 dtk`): rebah datar di meja (`y ≈ 570 px`)
  - Rata-rata percepatan `Δ²y ≈ 15 px/frame²` (mendekati gravitasi bumi `~17 px/frame²`), sinkron dengan audio (`potongan-8` identik dengan `potongan-7`: notifikasi `1,00 dtk`, bunyi jatuh `2,02 / 2,10 dtk`).
- **Buku diam di meja (`2,08–2,96 dtk`):** terlihat nyata. Sudut persegi tegas, warna sampul biru-abu redup, tepi kertas krem wajar, bayangan kontak lembut di atas meja kayu di samping kipas warna. Tidak ada lompatan maupun perubahan warna saat diam.

### 3. Shot 10 (`23,79–30,00 dtk`) — Sentilan tangan kiri, batas tangan, telunjuk kanan, dan pengukuran putar
- **Batas tangan & telunjuk kanan (`24,415–24,665 dtk`):** **bersih dan utuh.** Pada pembesaran ultra-rapat (`f016–f022`), telunjuk kanan tetap lurus, lengkap, dan menopang buku di setiap frame; ujung jari kiri di depan sudut kanan buku menyapu dengan blur gerak alami tanpa halo potongan atau buku bocor menembus tangan.
- **Arah sapuan vs arah putar:** **100% sesuai.** Tangan kiri menyapu tepi depan buku dari kiri ke kanan (`24,457–24,582 dtk`), memutar buku **berlawanan arah jarum jam (CCW dari atas)** — sisi depan buku bergerak dari kiri ke kanan (`24,58 → 25,91 dtk`).
- **Kecepatan putar terukur (dari pergantian muka penuh biru `B` dan putih `W`):**

| Rentang waktu | Putaran | Durasi (`Δt`) | Kecepatan rata-rata |
|---|---|---|---|
| `24,58 → 25,08 dtk` (sesudah sapuan) | `0,50` (`W → B`) | `0,50 dtk` | **`~1,00 putaran/dtk`** |
| `25,08 → 25,75 dtk` | `0,50` (`B → W`) | `0,67 dtk` | **`~0,75 putaran/dtk`** |
| `25,75 → 26,41 dtk` | `0,50` (`W → B`) | `0,66 dtk` | **`~0,76 putaran/dtk`** |
| `26,41 → 27,08 dtk` | `0,50` (`B → W`) | `0,67 dtk` | **`~0,75 putaran/dtk`** |
| `27,08 → 27,91 dtk` | `0,50` (`W → B`) | `0,83 dtk` | **`~0,60 putaran/dtk`** |
| `27,91 → 28,91 dtk` | `0,50` (`B → W`) | `1,00 dtk` | **`~0,50 putaran/dtk`** |
| `28,91 → 29,91 dtk` | `0,50` (`W → B`) | `1,00 dtk` | **`~0,50 putaran/dtk`** |

- **Penilaian fisika:** sangat wajar (~3,5 putaran dalam ~5,4 dtk, mulai ~1,0 rev/s lalu melambat ke ~0,5 rev/s). Tidak ada lompatan tangan/6 frame seperti di `potongan-7`.

### 4. Kesinambungan & ketajaman (termasuk Shot 8 360p)
- **Letak buku Shot 1 akhir (`2,83 dtk`) vs Shot 3 (`4,50–5,33 dtk`):** sangat konsisten, keduanya rebah sejajar tepi laptop tepat di sebelah kanan kipas contoh warna.
- **Warna, cahaya, dan ketajaman antar shot:** serasi di seluruh shot 720p (`sharpness stddev`: Shot 1 `27,34`, Shot 3 `23,84`, Shot 5 `13,38` karena DOF dangkal, Shot 10 `33,31`).
- **Shot 8 (masih 360p, `stddev 14,11`):** latar dinding kuning/kursi/tanaman memang lebih lunak daripada Shot 1/3/10, namun karena posisi kepala tokoh di foreground memang blur (DOF dangkal) dan layar laptop tempelan 720p sangat tajam, perbedaannya **tidak mengganggu pada kecepatan normal**.

### 5. Teks penutup (`24,8` & `25,5 dtk`)
- Kalimat 1 (`Website Anda malah bikin kesempatan melayang?`): fade-in `24,8–24,9 dtk`, penuh `25,0–27,4 dtk` (**~2,4 dtk**, cukup).
- Kalimat 2 (`Segera konsultasikan dengan ahlinya.`): fade-in `25,5–25,6 dtk`, penuh `25,7–27,4 dtk` (**~1,7 dtk**, agak ketat untuk pembaca santai di ponsel).
- Logo `IMAJINER`: masuk `28,0 dtk`, penuh `28,1–30,0 dtk` (**~1,9 dtk**).
- Gradasi gelap bawah dan kontras huruf putih kuat dan rapi.

### 6. Anatomi tangan & artefak AI
- **Shot 3:** tangan kanan di trackpad sangat bersih (jumlah dan lekuk jari alami, tekstur 720p bagus), lengan kiri wajar di belakang layar.
- **Shot 10:** tangan kiri menampilkan 5 jari utuh (`24,66–24,96 dtk`) dan telunjuk kanan utuh. Tidak ada jari berlebih, lubang dinding, maupun artefak AI mengganggu.
- **Titik potong:** seluruh 9 cut bersih (`2,958`, `4,333`, `5,542`, `11,625`, `12,750`, `15,250`, `19,583`, `21,083`, `23,792 dtk`).

---

## Daftar temuan

| # | Waktu | Shot | Tingkat | Catatan & perbaikan | Biaya |
|---|---|---|---|---|---|
| 1 | `25,5–27,5 dtk` | 10 | **Sebaiknya** | Kalimat kedua teks penutup hanya tampil penuh **`~1,7 dtk`** (`25,7–27,4 dtk`). Masih terbaca, tapi sedikit ketat di ponsel tepat sesudah kalimat pertama. Perbaikan: majukan fade-in kalimat 2 ke `~25,2 dtk` (atau tahan keduanya sampai `27,7 dtk`, logo masuk `28,1 dtk`). | Edit gratis |
| 2 | `24,58–25,00 dtk` | 10 | **Boleh dibiarkan** | Sesudah menyapu buku, tangan kiri terbuka lebar lima jari mengambang sekitar ~0,5 dtk seperti pose pesulap sebelum turun ke meja — anatominya bersih, hanya terasa sedikit teatrikal dibanding wajah datar tokoh. | Tidak perlu |
| 3 | `25,08–27,08 dtk` | 10 | **Boleh dibiarkan** | Laju putar sempat terasa hampir konstan di `~0,75 rev/s` selama ~2 detik sebelum melambat ke `~0,60 → 0,50 rev/s`. Tidak mencolok di kecepatan normal. | Render 3D lokal (0 kredit) bila ingin dipoles |
| 4 | `19,58–21,08 dtk` | 8 | **Boleh dibiarkan** | Masih 360p (latar lebih lunak dari Shot 1/3/10, ditambah sisa benda buram kecil di belakang bezel atas sejak awal). Tidak mencolok karena fokus penonton ada di layar laptop 720p yang tajam. | Klip ulang berbayar bila ingin serba 720p |
| 5 | `24,457–24,498 dtk` | 10 | **Boleh dibiarkan** | Saat jari kiri menekuk cepat di depan sudut buku pada frame blur gerak (`f017–f018`), bentuk buku jari sedikit membulat karena blur — hanya tampak saat dijeda per frame. | Tidak perlu |

Tidak ada temuan tingkat **Wajib**.

---

## Putusan

**Lolos (siap dikirim).**

Ini versi terbaik sejauh ini: wajah tokoh di seluruh klip 720p (Shot 1, 3, 5, 10) sudah sangat cocok dengan `refs/acuan/wajah.jpg`, fisika putar dan jatuh Shot 1 maupun sapuan tangan kiri Shot 10 masuk akal dan mulus, batas tangan serta telunjuk kanan bersih, dan buku diam di meja tampak nyata. Satu-satunya perbaikan gratis yang masih sepadan sebelum ekspor final adalah menambah ~0,3–0,5 dtk waktu tampil kalimat kedua teks penutup (Temuan 1), plus pengecekan telinga manusia untuk rasa musik dan efek suara.
