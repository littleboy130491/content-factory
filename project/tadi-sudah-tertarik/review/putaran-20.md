# Review Putaran 20: Tadi Sudah Tertarik (`potongan-21.mp4`)

- **Video yang dinilai:** `edit/potongan-21.mp4` (30,0 dtk, 720 frame, 24 fps, 1280×720).
- **Pembanding:** `edit/potongan-20.mp4`.
- **Masukan pemilik (kata per kata):** *"bagian akhir masih aneh, buku itu tidak mudah berdiri seimbang tanpa dipegang tangan satunya, tangan satunya akan memberi sedikit putaran awal untuk diteruskan jari. mirip seperti sepeda di mana di awal butuh dorongan dari kaki"*. Syarat lama tetap berlaku: jari penopang mengayun jelas di awal, dan kecepatan datang dari jari itu.
- **Cakupan:** hanya Shot 10 (`f571–719`), termasuk klip baru (`f571–612`), sambungan **`613`, `629`, `680`**, arah/kecepatan putar, ayunan jari penopang, tangan kiri, tanda gerak mundur, serta teks dan logo. Frame `0–570` terverifikasi tidak berubah (`diff 0,00` di `f0, 30, 68, 84, 120, 133, 250, 400`; `0,53–0,69` di `f560, 569, 570` akibat kompresi ulang).
- **Cara cek:** ditonton langsung (`read_file` `23,75–27,5 dtk` 6 fps dan `27,5–30,0 dtk` 4 fps), contact sheet 24 fps (`s10_hold_571_618.jpg`, `s10_hands_571_606.jpg`, `s10_seams_613_629_680.jpg`, `s10_spin_610_719.jpg`, `s10_full_text_logo.jpg`), zoom tinggi tangan kiri (`lhand_zoom_574_593.jpg`), strip tepi buku berurutan untuk arah & laju putar (`spin_direction_strips.jpg`), heatmap selisih 4× di ketiga sambungan (`seam_pairs_diff.jpg`), pelacakan posisi jari & kepalan, deteksi kedipan, serta phase correlation pasca-inversi zoom smoothstep `(610, 300)` mulai `f571`.

---

## Ringkasan cepat

1. **Fisika awal (`f571–600`) jauh lebih masuk akal dan berhasil menjawab keluhan utama pemilik.** Tangan kiri benar-benar memegang tepi kanan buku, memberi dorongan putar awal (`f578–583`), dan baru melepasnya saat buku **sudah berputar kencang** (`f584–586`). Tidak ada lagi momen buku diam/mengambang tanpa dipegang, jari tangan kiri anatomis benar (5 jari), dan arah putar konsisten **`kanan → kiri`** pada tepi depan sampai akhir.
2. **Akan tetapi, sambungan `f629` bermasalah jelas (`Wajib`).** Di `f628→629`, seluruh kepalan/jari kanan melompat **`(-5,41, +9,18 px)`**, buku melompat `7 px` lebih tinggi dan `65 px` lebih lebar sambil berubah dari hampir seluruhnya putih menjadi ~85% biru (`book diff = 10,67`), lalu **laju putar mendadak melambat** (`book diff` anjlok `3,7×` ke `2,87`, tertahan ~6 frame biru datar `f629–634`). Sambungan `f613` dan `f680` jauh lebih kecil tetapi masing-masing masih meninggalkan lompatan mikro wajah/warna/fase buku (`Sebaiknya`). Semua perbaikan bisa dilakukan lewat **edit gratis (0 kredit)**.

---

## Hasil per poin penilaian

### 1. Fisika memegang, memutar awal, dan melepas (`f571–600`)
- **Sudah masuk akal secara fisika:**
  - `f571–577`: tangan kiri memegang erat tepi kanan buku yang sedikit miring.
  - `f578–583`: tangan kiri jelas mengayun/mendorong memberi momentum putar awal, lalu ibu jari dan telunjuk membuka rapi (`f580–586`).
  - `f584–586`: saat tangan kiri lepas, buku **sudah mendatar dan berputar jelas**; tidak ada satu frame pun di mana buku diam atau hampir diam tanpa dipegang.
  - `f585–600`: jari telunjuk kanan langsung menyapu **27 px ke kiri** (`x=642 → 615`) dan meneruskan putaran (`f586–592–598`, ~`5–6 frame` per setengah putaran).

### 2. Arah & kecepatan putar (`f585–719`)
- **Arah putar konsisten:** dicek pada strip berurutan `spin_direction_strips.jpg` di lima segmen (`f585–600`, `f601–612`, `f613–628`, `f629–644`, `f675–690`). Sisi putih dan biru di tepi depan terus bergerak **`kanan → kiri`** (berlawanan arah jarum jam dari atas) dari pelepasan sampai `f719`. Tidak ada pembalikan arah.
- **Kecepatan putar tidak stabil di `f629`:**
  - `f613–628`: cepat dan hidup (~`4–6 frame` per setengah putaran).
  - **`f629–638`:** tiba-tiba melambat menjadi ~`9 frame` untuk satu setengah putaran (`f629–634` didominasi 6 frame tepi biru yang nyaris statis, `book diff` turun dari `10,67` di `f628→629` ke `2,87` di `f629→630`).

### 3. Sambungan `613`, `629`, dan `680` (unzoomed + `seam_pairs_diff.jpg`)

| Sambungan | `full` | `book` | `hand` | `head` | `wall` | `dBGR_wall` | Pergeseran `phaseCorr` | Penilaian |
|---|---:|---:|---:|---:|---:|---|---|---|
| **`f612→613`** (`25,54 dtk`) | 2,02 | 8,41 | 4,06 | **7,74** | 1,54 | `(-0,6, -0,7, +0,5)` | `head(+0,30,+0,21)` `finger(-2,72,-1,30)` `fist(-0,14,+0,12)` | Arah & fase buku nyambung rapi (`f612` `25%W/75%B` → `f613` `15%W/85%B`), kepalan terkunci; tetapi `head diff` tertinggi di Shot 10 (mikro-geser ekspresi/cahaya wajah) + sedikit beda warna dinding. (**Sebaiknya**) |
| **`f628→629`** (`26,21 dtk`) | **2,26** | **10,67** | **5,91** | 5,10 | 1,61 | `(+0,6, +0,1, +0,0)` | `head(+1,23,+0,35)` `finger(-2,09,+0,76)` **`fist(-5,41,+9,18)`** | **Lompatan paling nyata:** seluruh kepalan & ibu jari kanan menyala terang di `diff x4`, buku berubah mendadak dari putih (`width=156, y=256`) ke ~85% biru (`width=196, y=249`), posisi jari `x=625→621`, dan putaran melambat drastis (`10,67 → 2,87`). (**Wajib**) |
| **`f679→680`** (`28,33 dtk`) | 2,19 | 6,30 | 3,90 | 5,67 | **1,70** | `(-0,9, +0,6, +0,0)` | `head(+0,68,+0,14)` `finger(-0,52,+0,59)` `fist(-0,31,+0,77)` | Kepalan & lengan sangat stabil, tetapi tepi buku melompat fase & kemiringan (`f679` biru penuh agak naik-kanan → `f680` ~40% putih miring kiri-bawah) disertai beda warna dinding tertinggi tepat saat `IMAJINER` muncul. (**Sebaiknya**) |

### 4. Ayunan jari penopang
- **Terlihat jelas dan alami:** dari `f582` ke `f600` jari telunjuk kanan menyapu **`27 px` ke kiri** (`x=642 → 615`), lalu berayun bolak-balik **`~6–11 px`** sepanjang `f607–645` (`613 ↔ 620 ↔ 616 ↔ 621 ↔ 618 ↔ 625 ↔ 621 ↔ 630 ↔ 619`). Tidak kaku dan tidak berlebihan.
- Catatan: penurunan laju putar di `f629–634` sedikit melemahkan kesan bahwa ayunan jari tersebut langsung menjaga putaran tetap kencang (akan otomatis pulih bila sambungan `f629` diperbaiki).

### 5. Tangan kiri (`f571–600`) & bentuk buku
- Dicek di `lhand_zoom_574_593.jpg`: **jumlah dan bentuk jari benar (5 jari)** saat memegang (`f571–579`), mengibaskan/melepas (`f580–586`: ibu jari ke atas, telunjuk menunjuk kanan, tiga jari menekuk rapi), hingga turun ke meja (`f587–593`).
- Buku tetap **satu, tipis, konsisten** (sampul biru-abu, tepi krem) dan tidak menembus tangan maupun wajah.
- *(Boleh)* Di `f588–590` tampak sangat tipis celah gelap di sudut kanan-atas buku saat berputar cepat (blur/sudut tepi, hanya terlihat di zoom dekat).

### 6. Tanda gerak mundur
- **Tidak ada yang mencolok:** tidak ditemukan kedipan mundur (outlier luminansi mata hanya `f602–606` `+5` akibat pantulan/tepi buku dekat pipi; mata terbuka wajar sepanjang `f571–719`), tangan kiri di meja tenang (`diff < 1,1` kecuali di sambungan `612, 628, 679`), dan lengan baju maupun rambut bergerak wajar.

### 7. Teks, logo, dan sentakan area bawah (`f571–718`)
- Phase correlation unzoomed: **`0` lonjakan `>1,2 px`** di semua wilayah (`dinding max_e=0,17`, `kepala max_e=0,72`, `badan max_e=0,81`, `bahu max_e=0,33`, `lengan max_e=1,19`), termasuk di bawah logo `f660–719`.
- Teks 1 (*"Website Anda malah bikin kesempatan melayang?"*, `~24,1–26,0 dtk`), teks 2 (*"Segera konsultasikan dengan ahlinya."*, `~26,2–27,7 dtk`), dan logo **`IMAJINER`** (`~28,1–30,0 dtk`) tajam dan kontras baik.

---

## Daftar temuan

| # | Frame & waktu | Shot | Apa yang terlihat / terukur | Kenapa janggal | Tingkat | Perbaikan konkret & biaya |
|---|---|---|---|---|---|---|
| 1 | `f628→629` (`26,17–26,21 dtk`) | 10 | Kepalan & jari kanan melompat **`(-5,41, +9,18 px)`**, buku loncat `y=256→249` dan melebar `156→196 px` dari putih penuh ke ~85% biru (`book diff=10,67`), `head=(+1,23,+0,35)`, lalu putaran mendadak melambat (`book diff` turun ke `2,87`, 6 frame biru datar `f629–634`). | Pada kecepatan normal terasa seperti kedutan/lompatan tangan sekaligus putaran yang tiba-tiba melambat tepat di tengah teks penutup. | **Wajib** | Ganti titik potong `f629` dengan frame di klip mundur yang lebih cocok posisi kepalan, fase tepi putih buku, dan laju putarnya terhadap `f628`; jika perlu hindari bagian lambat `f629–634` atau sesuaikan kecepatan sedikit agar kontinu. **Edit gratis (0 kredit).** |
| 2 | `f612→613` (`25,50–25,54 dtk`) | 10 | Arah/fase buku dan kepalan sudah rapi, tetapi `head diff=7,74` (tertinggi di Shot 10), `finger dx=-2,72 px`, dan `wall dBGR=(-0,6, -0,7, +0,5)`. | Ada kedipan mikro di wajah/pencahayaan bila penonton menatap wajahnya saat klip berpindah. | **Sebaiknya** | Samakan warna dinding/wajah (`warna.py` atau grade ringan) dan beri penyelarasan posisi `~1–2 px` (atau blend sangat singkat 1 frame di wajah saja bila perlu). **Edit gratis (0 kredit).** |
| 3 | `f679→680` (`28,29–28,33 dtk`) | 10 | Buku melompat fase dan kemiringan (`f679` biru penuh naik-kanan → `f680` ~40% putih miring kiri-bawah, `book diff=6,30`), `head diff=5,67`, dan `wall dBGR=(-0,9, +0,6, +0,0)` (`wall=1,70`, tertinggi di Shot 10). | Pergeseran tipis warna latar dan kemiringan buku terjadi tepat ketika logo `IMAJINER` muncul. | **Sebaiknya** | Geser titik sambung `f680` ke frame tepi biru yang lebih sejajar kemiringannya dengan `f679`, lalu samakan warna terhadap frame sebelumnya. **Edit gratis (0 kredit).** |
| 4 | `f588–590` (`24,50–24,58 dtk`) | 10 | Celah gelap tipis di sudut kanan-atas buku saat berputar cepat. | Motion blur tepi sampul/halaman; hanya terlihat pada zoom dekat. | **Boleh** | Tidak perlu diubah. |
| 5 | `f592–719` | 10 | Tepi depan buku melintas agak mepet di depan ujung hidung (tidak menembus wajah; sama seperti putaran sebelumnya). | Jarak foreground sempit, hanya terlihat jika dijeda. | **Boleh** | Tidak perlu diubah. |

## Tiga perbaikan paling berharga
1. Perbaiki titik sambung `f629` agar kepalan tangan kanan tidak melompat, fase tepi putih buku nyambung, dan laju putar tidak turun mendadak (temuan #1).
2. Samakan warna dan posisi mikro wajah di sambungan `f613` (temuan #2).
3. Sesuaikan titik sambung dan warna di `f680` agar mulus tepat saat `IMAJINER` muncul (temuan #3).

## Yang tidak bisa dinilai penuh
- Audio tidak diperiksa ulang karena dikonfirmasi sama dengan `potongan-20` (hanya kompresi ulang); keseimbangan rasa audio akhir tetap perlu dicek dengan telinga manusia sebelum rilis.
- Frame `0–570` tidak direview ulang penuh karena terverifikasi sama dengan `potongan-20.mp4`.

---

## Putusan

**BELUM LOLOS.**

Bagian terpenting dari masukan pemilik sudah terpecahkan: klip awal `f571–600` kini sangat masuk akal secara fisika (tangan kiri memegang, memberi putaran awal, melepas saat buku sudah berputar kencang, 5 jari benar, arah putar konsisten, ayunan jari kanan jelas). Yang masih menghalangi rilis adalah **sambungan `f629`** (lompatan kepalan tangan kanan, lompatan buku, dan perlambatan putar mendadak), ditambah dua polesan warna/fase kecil di `f613` dan `f680`. Semuanya dapat dibereskan dengan **edit gratis (0 kredit)** tanpa membuat klip baru.
