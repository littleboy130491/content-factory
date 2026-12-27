# Review Putaran 6: Tadi Sudah Tertarik (Audit Fisika)

- **Video yang dinilai:** `edit/potongan-7.mp4` (30,0 dtk, 1280×720, 24 fps, AAC stereo).
- **Fokus:** lanjutan `review/putaran-5.md` dengan standar fisika ketat khusus pada **Shot 1 (`0,00–2,96 dtk`)** dan **Shot 10 (`23,79–30,00 dtk`)**, menindaklanjuti penolakan pemilik atas `potongan-6` ("tidak mungkin rotasi buku bisa secepat itu dengan light touch").
- **Metode:** ditonton pada kecepatan normal, lalu diukur dan diperiksa per frame (24 fps) menggunakan `review/frame-7/`, kisi rotasi buku, penggaris vertikal `50 px` untuk jatuh bebas Shot 1, dan perbandingan onset audio `potongan-7` vs `potongan-6`.

---

## Ringkasan cepat

Masalah fisika utama yang membuat pemilik menolak `potongan-6` **sudah beres**. Pada Shot 10, buku tidak lagi berputar liar setelah sentilan ringan: kecepatan putarnya turun menjadi sekitar **0,75 putaran/dtk** lalu melambat bertahap hingga **0,25 putaran/dtk** (total ~2,5 putaran dalam 5 detik), searah tarikan/sentilan tangan kiri. Pada Shot 1, buku melambat halus sebelum oleng dan jatuh mengikuti **percepatan gravitasi nyata** (`Δ²y ≈ 15 px/frame²` dibanding teori gravitasi bumi `~17 px/frame²`), tepat bertemu bunyi jatuh di `2,02 dtk`.

Satu kekurangan yang masih layak dicatat ada di **lompatan 6 frame tangan kiri Shot 10 (`24,748 → 24,790 dtk`)**, bukan pada laju putarnya.

---

## Pengukuran fisika

### 1. Shot 10 (`23,79–30,00 dtk`) — Sentilan, arah, dan perlambatan
- **Arah putar vs arah dorongan:** sisi depan buku bergerak dari kanan ke kiri (searah jarum jam bila dilihat dari atas), sesuai tarikan/sentilan tangan kiri di sudut kanan buku ke arah depan-bawah (`24,62–24,87 dtk`).
- **Kecepatan putar terukur (dari pergantian muka penuh biru `B`, putih `W`, dan sisi pendek):**

| Rentang waktu | Putaran | Durasi (`Δt`) | Kecepatan rata-rata |
|---|---|---|---|
| `24,71 → 25,37 dtk` (lepas sentilan) | `0,50` (`W → B`) | `0,66 dtk` | **`~0,76 putaran/dtk`** |
| `25,37 → 26,04 dtk` | `0,50` (`B → W`) | `0,67 dtk` | **`~0,75 putaran/dtk`** |
| `26,04 → 26,87 dtk` | `0,50` (`W → B`) | `0,83 dtk` | **`~0,60 putaran/dtk`** |
| `26,87 → 27,87 dtk` | `0,50` (`B → W`) | `1,00 dtk` | **`~0,50 putaran/dtk`** |
| `27,87 → 28,71 dtk` | `0,25` (`W → sisi pendek`) | `0,84 dtk` | **`~0,30 putaran/dtk`** |
| `28,71 → 29,71 dtk` | `0,25` (`sisi pendek → B`) | `1,00 dtk` | **`~0,25 putaran/dtk`** |

- **Penilaian fisika:** sangat masuk akal. Sentilan ringan-sedang pada buku catatan bersampul keras di atas tumpuan jari yang minim gesekan wajar menghasilkan laju awal `<1 putaran/dtk` lalu melambat hampir linear akibat gesekan titik tumpu hingga ~0,25 putaran/dtk. Tidak ada lonjakan kecepatan tanpa sebab sesudah `24,79 dtk`.
- **Lompatan tangan & pergantian buku 3D (`f024 → f025`, `24,748 → 24,790 dtk`):**
  - Selisih piksel melonjak ke **`hand = 18,40`** dan **`book = 19,78`** (>2× frame di sekitarnya).
  - Tangan kiri melompat turun dari pose telapak/jari terbuka ke atas (`f024`) menjadi jari telunjuk menunjuk ke atas (`f025`). Di frame yang sama, buku 3D masuk pada **sisi tepi putih yang sama** (jauh lebih mulus daripada loncatan warna punggung di `potongan-6`) dan titik tumpu jari terkunci pas di tengah.
  - Pada kecepatan normal terbaca cukup cepat seperti tarikan tangan refleks, tetapi bila mata tertuju ke tangan kiri akan terasa sedikit lompat/berubah bentuk.
- **Dinding dan rambut:** dinding kuning di belakang buku dan tepi rambut di sebelah kiri buku bersih — tidak ada lubang, bercak, maupun kedipan.

### 2. Shot 1 (`0,00–2,96 dtk`) — Putaran, oleng, jatuh bebas, pendaratan
- **Kecepatan putar awal terukur (`0,00–1,58 dtk`):**
  - `0,17 → 0,50 dtk` (`B → W`, `0,50 rev`): **`~1,50 putaran/dtk`**
  - `0,50 → 0,92 dtk` (`W → B`, `0,50 rev`): **`~1,20–1,50 putaran/dtk`**
  - `0,92 → 1,33 dtk` (`B → W`, `0,50 rev`): **`~1,20–1,50 putaran/dtk`**
  - `1,33 → 1,58 dtk` (`W → mendekati B`, `~0,25–0,30 rev`): **`~1,0–1,2 putaran/dtk`**
  - Melambat halus tanpa perubahan kecepatan mendadak. Karena adegan dibuka dalam keadaan buku sudah berputar, kecepatan awal ~1,5 putaran/dtk masih wajar (lebih lincah dari Shot 10 karena memang belum diketahui seberapa kuat dorongan awalnya).
- **Oleng dan lepas dari jari (`1,58–1,79 dtk`):** miring bertahap (~3° di `1,625`, ~10° di `1,667`, ~18° di `1,708`, ~25° di `1,750`), meluncur lepas dengan bersih di `1,792 dtk` (`f044`). Titik tumpu tetap menempel di bawah buku selama oleng.
- **Percepatan jatuh bebas terukur (penggaris `50 px`, `1,792 → 2,042 dtk`):**
  - `f044` (`1,792 dtk`): `y ≈ 225 px`
  - `f045` (`1,833 dtk`): `y ≈ 255 px` (`Δy ≈ +30 px`)
  - `f046` (`1,875 dtk`): `y ≈ 295 px` (`Δy ≈ +40 px`)
  - `f047` (`1,917 dtk`): `y ≈ 350 px` (`Δy ≈ +55 px`)
  - `f048` (`1,958 dtk`): `y ≈ 425 px` (`Δy ≈ +75 px`)
  - `f049` (`2,000 dtk`): `y ≈ 515 px` (`Δy ≈ +90 px`, mendekati permukaan meja)
  - `f050` (`2,042 dtk`): sisi kanan menyentuh meja (`y ≈ 565 px`, sisi kiri masih ~15°)
  - `f051` (`2,083 dtk`): rebah rata di meja (`y ≈ 570 px`)
  - **Uji gravitasi bumi:** selisih percepatan `Δ²y` = `+10, +15, +20, +15 px/frame²` (rata-rata **`~15 px/frame²`**). Dengan skala ruang kira-kira `~10 px/cm` (`375 px ≈ 38 cm` dari jari ke meja), gravitasi bumi `9,8 m/s²` pada `24 fps` menghasilkan **`~17 px/frame²`** dan waktu jatuh `~0,28 dtk` (hasil terukur: **`0,25 dtk`**, sedikit lebih cepat karena sudah ada kecepatan awal miring saat lepas dari jari). **Sesuai hukum fisika.**

### 3. Berat buku, titik tumpu, dan bunyi jatuh
- **Berat & titik tumpu:** ketebalan buku konsisten di kedua shot, sudut tegas, tidak lagi tampak ringan seperti piringan plastik. Titik tumpu berada di tengah bawah buku di Shot 10 dan bergeser alami ke sisi kiri bawah sesaat sebelum jatuh di Shot 1.
- **Audio jatuh:** trek audio `potongan-7` identik dengan `potongan-6` (`0,0 dB` selisih pada `1,90–2,20 dtk`). Puncak bunyi jatuh di **`2,02 dtk`** jatuh tepat antara `f049` (`2,000 dtk`) dan `f050` (`2,042 dtk`, benturan sudut pertama), dan aksen kedua di **`2,10 dtk`** tepat saat seluruh badan buku rebah rata (`f051`, `2,083 dtk`). Sangat sinkron.

---

## Daftar temuan

| # | Waktu & frame | Shot | Tingkat | Catatan & perbaikan | Biaya |
|---|---|---|---|---|---|
| 1 | `24,748–24,790 dtk` (`f024–f025`) | 10 | **Sebaiknya** | Tangan kiri melompat turun dan berubah pose dari telapak terbuka ke telunjuk menunjuk akibat potongan 6 frame (`hand diff = 18,40`, `book diff = 19,78`). Pada kecepatan normal cukup cepat seperti tarikan tangan refleks, tapi terasa lompat bila diperhatikan. Perbaikan opsional: beri cross-dissolve sangat pendek (`1–2 frame`) hanya pada area tangan kiri, atau kurangi buangan dari 6 frame menjadi 3–4 frame bila memungkinkan. | Edit lokal (0 kredit) |
| 2 | `27,5–30,0 dtk` | 10 | **Boleh dibiarkan** | Saat kecepatan buku melambat sampai `~0,25–0,30 putaran/dtk`, bidang buku tetap rata sempurna `0°` seperti giroskop presisi; di dunia nyata biasanya muncul goyangan sangat halus. Tidak mengganggu penonton biasa saat membaca logo `IMAJINER`. | Render 3D lokal (0 kredit) bila ingin dipoles |
| 3 | `0,00–0,92 dtk` | 1 | **Boleh dibiarkan** | Kecepatan awal Shot 1 (`~1,5 putaran/dtk`) lebih lincah daripada Shot 10 (`~0,75 putaran/dtk`), namun masih wajar karena klip dibuka dalam keadaan sudah berputar kuat dan terus melambat halus sebelum jatuh. | Tidak perlu |
| 4 | `1,958–2,10 dtk` | 1 | **Boleh dibiarkan** | Perbandingan `p7` vs `p6` mengonfirmasi audio sama persis dan timing benturan (`2,02 / 2,10 dtk`) pas; rasa/kealamian SFX tetap perlu didengar langsung oleh telinga manusia. | — |

Tidak ada temuan tingkat **Wajib**.

---

## Putusan

**Lolos (siap dikirim).**

Secara fisika, baik **Shot 10** (`~0,76 → 0,25 putaran/dtk`, ~2,5 putaran dalam 5 dtk, searah dorongan) maupun **Shot 1** (`~1,5 → 1,0 putaran/dtk`, oleng alami, jatuh `Δ²y ≈ 15 px/frame²` mendekati gravitasi bumi `~17 px/frame²`, sinkron dengan bunyi jatuh `2,02 dtk`) kini masuk akal dan tidak lagi terkesan palsu. Tidak ada temuan **Wajib** tersisa; satu perbaikan opsional yang paling sepadan (gratis) bila ingin lebih halus lagi adalah memperlembut lompatan 6 frame tangan kiri di `24,748–24,790 dtk`.
