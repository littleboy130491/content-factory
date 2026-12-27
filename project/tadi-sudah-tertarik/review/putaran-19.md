# Review Putaran 19: Tadi Sudah Tertarik (`potongan-20.mp4` versi baru)

- **Video yang dinilai:** `edit/potongan-20.mp4` (30,0 dtk, 720 frame, 24 fps, 1280×720).
- **Pembanding:** `edit/potongan-20a.mp4` (versi putaran 18), `edit/potongan-19.mp4`, serta temuan Wajib #1 dan Sebaiknya #2 dari `review/putaran-18.md`.
- **Cakupan:** hanya bagian yang berubah — akhir Shot 9 (`f565–574`), awal Shot 10 dan kurva kecepatan baru (`f575–606`, diperiksa sampai `f650`), gradien gelap & teks penutup (`f575–719`), serta cek cepat kesamaan `f0–570` terhadap `potongan-20a.mp4` dan kestabilan bawah logo pasca-pergeseran zoom.
- **Cara cek:** ditonton langsung (`read_file` `23,4–27,2 dtk` 6 fps dan `27,0–30,0 dtk` 3 fps), inspeksi contact sheet 24 fps rapat (`s9_to_s10.jpg`, `s10_575_608.jpg`, `s10_close_575_608.jpg`, `s10_609_650.jpg`) dan zoom 2× (`zoom2x_576_606.jpg`), aliran optik Lucas-Kanade & phase correlation pasca-inversi zoom smoothstep `(610, 300)` mulai `f575`, serta peta frame terhadap `potongan-19.mp4`.

---

## Ringkasan cepat

Kedua temuan putaran 18 (**Wajib #1** kurva kecepatan awal Shot 10 dan **Sebaiknya #2** sinkronisasi gradien gelap) **selesai dengan rapi**. Gerak awal Shot 10 (`f575–606`) sekarang benar-benar halus, alami, dan hidup sejak frame pertama tanpa jeda beku, tanpa kesan slow-motion, tanpa hentakan kecepatan berlebih di tangan kiri maupun jari penopang, dan **tanpa satu pun frame terlewat** (`1:1` dengan `P19` mulai `f605`). Frame antara di zoom 2× bersih, teks pertama tampil rapi dengan durasi baca cukup, perpanjangan 4 frame di akhir Shot 9 terasa wajar, dan area di bawah logo (`f660–719`) tetap `0` lonjakan `>1,2 px`. **Putusan: `LOLOS`.**

---

## Hasil per poin penilaian

### 1. Kehalusan awal putaran akhir (`f575–650`) — permintaan pemilik
- **Tanpa beku dan tanpa slow-motion:** dibanding `potongan-20a` (yang hampir beku lalu merayap `~0,67 dtk`), pada versi baru tangan kiri langsung mulai mendorong secara halus dan mencapai gerak penuh dalam ~9 frame (`0,37 dtk`), selaras dengan gerak kepala dan jari penopang:
  - **`lhand` (`f575→587`):** `0,23 → 0,44 → 0,95 → 1,40 → 1,87 → 2,71 → 3,04 → 3,44 → 5,09 → 5,47 → 5,69 → 5,79 px/f`.
  - **Pelepasan tangan kiri (`f587→594`):** mereda wajar di sudut buku (`2,37 → 2,79 → 3,06 px/f`) lalu turun mulus **`4,84 → 8,60 → 5,69 → 2,90 px/f`** (puncak `8,60 px/f`, **turun jauh** dari hentakan `13,18 px/f` di `potongan-20a` dan bahkan lebih lembut dari `10,00 px/f` di `potongan-19`).
  - **`rfng` (`f575→612`):** bergeser kanan pelan (`0,09 → 1,47 → 0,22 px/f` di `f575–588`), membalik lembut ke kiri (`-1,6 → -2,0 → -0,3 px/f` di `f588–597`), lalu mengayun ke kanan (`+0,1 → +2,9 px/f` di `f597–607`) dan menarik ke kiri-atas (`f608–612`: `3,42 → 8,56 → 9,28 → 9,88 px/f`) untuk mempercepat putaran. Transisi balik arah di `f607–612` adalah gerak ayun asli `1:1` dari `potongan-19`, bukan lompatan akibat frame terlewat.
  - **`head` (`f575→607`):** mengikuti tubuh secara sinusoidal mulus (`0,05 → 0,53 → 0,16` → kiri `-0,45 → -0,93 → -0,02` → kanan `+0,43 → +1,60 → +0,24 px/f`).
- **Tanpa frame terlewat:** peta frame terhadap `potongan-19.mp4` tepat **`1:1` (`step=+1`)** mulai **`P20 f605 → P19 f605`** hingga `f654` (`f607` utuh, tidak lagi melompat).
- *(Catatan teknis pada peta frame `f586→587`: nilai closest-frame `P20 f586→P19 f581` lalu `f587→f591` terjadi karena `P19` sendiri berosilasi di `f581–590`, sementara kurva LK flow `P20` terbukti kontinu tanpa lompatan.)*
- **Kestabilan bawah logo (`f660–719`, pasca-inversi zoom smoothstep `(610, 300)` mulai `f575`):**
  - `dinding`: `max_e = 0,11 px`, `0` lonjakan `>1,2 px`
  - `kepala`: `max_e = 1,24 px` (`f629`), **`0` di `f660+`**
  - `bahu`: `max_e = 0,67 px`, **`0` di `f660+`**
  - `badan`: `max_e = 2,25 px` (`f633` saat ayunan aktif), **`0` di `f660+`**
  - `lengan`: `max_e = 1,67 px` (`f659`), **`0` di `f660+`**

### 2. Artefak frame antara (`f575–606`)
- Diperiksa per frame (`s10_close_575_608.jpg`) dan diperbesar **2×** (`zoom2x_576_606.jpg`: `f576, 578, 580, 582, 584, 588, 592, 596, 598, 602, 604, 606`):
  - **Tidak ada** jari ganda atau tangan ghost di tangan kanan maupun kiri.
  - **Tidak ada** tepi buku robek atau berbayang ganda.
  - **Tidak ada** distorsi/pelelehan latar: binder abu-abu, tempat majalah putih, meja, dan dinding kuning tetap lurus dan tajam.

### 3. Gradien gelap & teks penutup (`f575–719`)
- **Gradien gelap bawah:** tertunda rapi ~`0,2–0,25 dtk` dibanding `potongan-20a` (`lum_bot`: `f575=127,0 → f578=122,9 → f585=78,0 → f593=35,4`, sedangkan `P20a` sudah turun ke `100,3` di `f578` dan `50,1` di `f585`). Perubahan gelapnya kini menyatu bersama mulainya gerak tangan dan teks.
- **Teks pertama** (*"Website Anda malah bikin kesempatan melayang?"*): muncul rapi setelah potongan `f575` (`23,96 dtk`), tajam dan terbaca penuh dari sekitar **`24,17 dtk` (`f580`) hingga `25,96 dtk` (`f623`)** (~`1,8 dtk` waktu baca).
- **Teks kedua** (*"Segera konsultasikan dengan ahlinya."*) dan **logo `IMAJINER`**: muncul bersih berurutan (`~26,2–27,7 dtk` dan `~28,3–30,0 dtk`), kontras kuat, tanpa tumpang tindih. Transisi fade opacity identik dengan `potongan-19`.

### 4. Akhir Shot 9 (`f565–574`, 4 frame lebih panjang)
- Seluruh `f565–574` stabil (`MAD 0,36–0,41`) menahan notifikasi *"Percakapan ditandai sebagai spam. Urungkan"* sebelum hard cut bersih ke Shot 10 di `f574→f575` (`122,38`).
- Tambahan 4 frame (`0,17 dtk`) terasa **sangat wajar** dan justru memberi jeda baca yang sedikit lebih nyaman.

### 5. Kesamaan `f0–570` terhadap `potongan-20a.mp4`
- `f0, 30, 68, 84, 120, 133, 200, 350, 480`: **`diff = 0,00`** (identik).
- `f560, 569, 570`: `0,53–0,69` (selisih tipis kompresi menjelang batas potongan baru).

---

## Daftar temuan

| # | Frame & waktu | Shot | Catatan | Tingkat |
|---|---|---|---|---|
| 1 | `f623–f629`, `f637–f641` (`25,96–26,71 dtk`) | 10 | Tepi depan buku melintas agak mepet di depan ujung hidung (tidak menembus wajah; sama seperti putaran 17–18). | **Boleh** |
| 2 | `f126–f132`, `f92–f96` | Inbox | Kursor panah (bukan tangan pointer) di atas baris email dan blur gerak zoom cepat; tidak berubah dari putaran 18. | **Boleh** |

Tidak ada temuan tingkat **Wajib** maupun **Sebaiknya**.

## Yang tidak bisa dinilai penuh
- Rasa keseimbangan volume musik vs notifikasi, bunyi jatuh, dan klik secara subjektif tetap perlu didengar langsung dengan telinga manusia sebelum rilis akhir.
- Bagian `f0–570` tidak direview ulang penuh karena terverifikasi sama dengan `potongan-20a.mp4`.

---

## Putusan

**LOLOS.**

`potongan-20.mp4` versi baru menuntaskan seluruh keluhan pemilik pada putaran 18: awal Shot 10 (`f575–606`) sekarang halus dan alami tanpa beku, slow-mo, hentakan, maupun frame terlewat (`1:1` dengan `P19` sejak `f605`), frame antara bersih di zoom 2×, teks penutup dan gradien gelap muncul rapi dengan waktu baca cukup, akhir Shot 9 wajar, dan area bawah logo tetap stabil. Siap dikirim ke pemilik (cukup cek akhir audio dengan telinga manusia).
