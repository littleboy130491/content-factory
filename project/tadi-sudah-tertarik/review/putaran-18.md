# Review Putaran 18: Tadi Sudah Tertarik (`potongan-20.mp4`)

- **Video yang dinilai:** `edit/potongan-20.mp4` (30,0 dtk, 720 frame, 24 fps, 1280×720, AAC stereo ~339 kbps).
- **Pembanding:** `edit/potongan-19.mp4` dan permintaan pemilik kata per kata: *"detik 4-5 tidak perlu menampilkan orang klik, langsung saja buka emailnya. di bagian akhir saat mau mutar sepertinya tidak smooth"*.
- **Cakupan:** hanya bagian yang berubah — Shot 1 (`f0–83`), kotak masuk → email terbuka (`f84–154`), awal Shot 10 (`f571–650`, termasuk frame antara aliran optik `f571–608`), serta pergeseran audio notifikasi, jatuh, dan klik. Bagian lain (`f155–570`, `f651–719`) dicek cepat untuk memastikan tidak berubah (`diff` `0,00` di `f220, 350, 480, 560`; `1,06–1,20` akibat re-encode di `f610–715`).
- **Cara cek:** ditonton langsung (`read_file` video + audio `0–6,2 dtk`, video `23,75–26,6 dtk` 6 fps), inspeksi contact sheet 24 fps rapat dan zoom 2×, pelacakan kursor berbasis template matching, aliran optik Lucas-Kanade & Farneback pasca-inversi zoom smoothstep `(610, 300)`, serta diff audio `P20 − P19` untuk mengisolasi SFX yang digeser.

---

## Ringkasan cepat

1. **Penghapusan Shot 3 & alur Shot 1 → Gmail → email terbuka: berhasil dan jauh lebih rapi.** Sambungan 13 frame di Shot 1 (`f12→13`) tak terlihat, notifikasi mendahului lirikan, bunyi jatuh pas di `f68`, kursor tidak melompat saat email terbuka di `f133` (selisih `1 px`), dan bunyi klik pas `3 frame` sebelum email terbuka (`5,43 dtk`).
2. **Frame antara aliran optik (`f571–608`): bersih secara visual.** Pada zoom 2× tidak ditemukan jari ganda, tepi buku robek, bayangan ganda, atau latar/binder yang meleleh.
3. **Awal putaran Shot 10 (`f571–610`): sentakan patah-patah `potongan-19` hilang, *tetapi* kurva kecepatan barunya menimbulkan kesan slow-mo lalu menghentak.** Sekitar `0,67 dtk` pertama (`f571–586`) terasa hampir beku lalu merayap lambat seperti slow-motion, kemudian tangan kiri menghentak turun lebih cepat dari aslinya (`13,18 px/f` vs `P19` `10,00 px/f` di `f596–597`), dan di `f607–610` jari penopang melompat `2,53 → 9,32 px/f` akibat `P19 f607` terlewat saat sinkronisasi. Karena keluhan pemilik persis soal rasa *smooth* di awal putaran akhir, putaran ini **`BELUM LOLOS`** sampai kurva `f571–610` dirapikan (perbaikan edit gratis, 0 kredit).

---

## Hasil per poin penilaian

### 1. Shot 10 `f571–650`: kehalusan dari diam sampai berputar
- **Perbandingan terhadap `potongan-19` (pasca-inversi zoom smoothstep `(610, 300)`):**
  - Pada `potongan-19`, `f571–586` benar-benar tersendat sejak frame pertama: `head` loncat `0,26–0,70 px/f`, `lhand` `4,6–7,2 px/f`, `rfng` `0,65–1,53 px/f`, `book` (Farneback) bolak-balik `1,04–4,95 px/f`. Itu penyebab keluhan pemilik.
  - Pada `potongan-20`, sentakan bolak-balik tersebut **hilang** dan **tidak ada gerak mundur** di `f571–608`. Dinding dan bahu stabil (`dinding max_e = 0,11 px`, `bahu max_e = 0,64 px`, `kepala max_e = 1,20 px`).
- **Tetapi muncul 2 ketidakwajaran kurva kecepatan (LK flow `f571–612`, unzoomed):**
  - **`f571–575` (`23,79–23,96 dtk`, `0,17 dtk`):** hampir beku total — `head 0,00–0,01`, `arm 0,01–0,02`, `rfng 0,01–0,03`, `book 0,01–0,05`, `lhand 0,00–0,23 px/f`.
  - **`f576–586` (`24,00–24,42 dtk`, `0,46 dtk`):** merayap lambat seperti **slow-motion** — `lhand` naik pelan `0,29 → 2,22 px/f`, `book` `0,15 → 0,81 px/f`, `rfng` `0,09 → 0,52 px/f`, `head` `0,04 → 0,32 px/f`. Tangan kiri tampak menggantung lalu lepas dari sudut buku terlalu pelan dibanding gerak tangan manusia normal.
  - **`f594–597` (`24,75–24,88 dtk`):** setelah sedikit melambat di `f591–594` (`lhand 4,76 → 3,02 → 2,81 → 2,79`), tangan kiri tiba-tiba menyapu turun drastis **`3,95 → 8,03 → 13,18 px/f`** (puncak `32%` lebih cepat daripada puncak `P19` `10,00 px/f`).
  - **`f607–610` (`25,29–25,42 dtk`):** peta frame terhadap `P19` menunjukkan **`P20 f607 → P19 f606`** lalu **`P20 f608 → P19 f608`** (`P19 f607` terlompati). Akibatnya kecepatan jari penopang melonjak **`2,53 → 9,32 px/f`** (3,7× dalam 1 frame; `P19` `1,45 → 5,46 → 9,49`).
- **`f611–650`:** identik dengan `potongan-19` (selisih hanya `1,06–1,20` re-encode); putaran dan ayunan berjalan normal, sambungan `f642–643` bersih.

### 2. Frame antara aliran optik (`f571–608`)
- Dicek frame per frame (`cv_s10_close_571_608.jpg`, `cv_s10_p20_vs_p19.jpg`, dan zoom 2× `f575, 580, 584, 588, 592, 595, 596, 598`):
  - **Jari ganda/ghost:** tidak ada. Jumlah jari tangan kanan maupun kiri benar di semua frame.
  - **Tepi buku robek:** tidak ada. Tepi biru-abu dan halaman krem tetap rapi.
  - **Bayangan & latar:** binder abu-abu, tumpukan majalah, dinding kuning, dan meja tetap lurus serta terkunci (`bingkai 0,17–0,48`, `wall 0,80–1,13`).
  - **Catatan kecil (`Boleh`):** di `f596` terlihat sangat tipis ujung jari melintas tepat di atas sudut kanan buku saat tangan turun cepat (motion blur wajar).

### 3. Kotak masuk ke email terbuka (`f84–154`)
- **Tampilan Gmail Indonesia:** jelas, wajar, padat (`Utama`, `Promosi 6 baru`, `Sosial`, pengirim realistis, isi email `FurniSolusi - 20 set workstation siap kirim` bersih dan tidak terpotong di `f133–150`).
- **Gerak kursor (template matching `f118–151`):**
  - `f126–132`: bergerak sangat halus ke atas teks `"siap kirim"` (`+0..+2 px/frame`).
  - **`f130` (`5,42 dtk`):** posisi `(703, 198)`, momen klik.
  - **`f133` (`5,54 dtk`):** email terbuka, kursor di `(702, 197)` — selisih hanya **`1 px` dari `f132` (`701, 197`)**, tidak ada lompatan sama sekali.
  - `f134–141`: diam sebentar di ruang kosong, lalu `f142–151` meluncur halus turun-kanan (`+9 → +30 px/f`).
- **Bunyi klik:** diff audio `P20 − P19` menangkap puncak klik baru di **`5,430 dtk` (`f130,3`)** (lama di `5,110 dtk` / `f122,6`), tepat **`3 frame` (`~112 ms`)** sebelum email terbuka di `f133` (`5,542 dtk`). Sangat pas.

### 4. Shot 1 (`f0–83`)
- **Sambungan 13 frame putaran awal (`f12→f13`):** tak terlihat (`MAD full=1,07`, `book=2,25`, `head=2,13`). Alignment terhadap `P19` tepat `offset=+13` dari `f13` sampai `f75`.
- **Lonjakan kecil `f21→f22` (`0,88→0,92 dtk`, `MAD full=2,55`):** berasal langsung dari klip asli `P19 f8→f9` (`2,75`), bukan dari penambahan 13 frame; secara visual bersih.
- **Notifikasi sebelum melirik:** diff audio `P20 − P19` menempatkan puncak notifikasi baru di **`1,700 dtk` (`f40,8`)** (lama `1,160 dtk` / `f27,8`). Di `cv_s1_glance_36_55.jpg`, ia masih menatap buku sampai `f48` (`2,00 dtk`), baru mulai bereaksi di `f49–55` (`2,04–2,29 dtk`) lalu menunduk mengikuti buku di `f56–57` (`2,33–2,38 dtk`). Jeda reaksi `~0,35–0,65 dtk` terasa alami.
- **Bunyi jatuh:** puncak bunyi jatuh bergeser `+13 frame` dari `2,300 dtk` ke **`2,840 dtk` (`f68,2`)**, tepat saat sudut kanan bawah buku menyentuh meja di **`f68` (`2,833 dtk`)** (selisih `0,2 frame` / `~7 ms`).

### 5. Alur cerita Shot 1 → langsung kotak masuk → email terbuka
- **Tetap terbaca jelas, bahkan lebih ringkas.** Frame akhir Shot 1 (`f83`) menunjukkan ia menatap ke arah laptop setelah buku jatuh; potongan langsung ke kotak masuk Gmail (`f84`) langsung terbaca sebagai apa yang ia lihat di laptop tanpa perlu adegan klik terpisah.

---

## Daftar temuan

| # | Frame & waktu | Shot | Apa yang terlihat / terukur | Kenapa janggal | Tingkat | Perbaikan konkret & biaya |
|---|---|---|---|---|---|---|
| 1 | `f571–f597` (`23,79–24,88 dtk`) dan `f607–f610` (`25,29–25,42 dtk`) | 10 | `f571–575` (`0,17 dtk`) hampir beku (`0,00–0,23 px/f`), `f576–586` (`0,46 dtk`) merayap lambat (`lh 0,29–2,22`, `bk < 0,81 px/f`), lalu tangan kiri menghentak turun sampai **`13,18 px/f`** di `f596–597` (`P19` puncak `10,00 px/f`); kemudian di `f607–610` (`P19 f607` terlewat) jari penopang melonjak **`2,53 → 9,32 px/f`** dalam 1 frame. | Terasa seperti *slow-motion* di setengah detik awal lalu dikejar cepat sehingga kurang alami saat tangan mulai mendorong dan melepaskan buku. | **Wajib** | Ramping ulang kurva kecepatan `f571–610` tanpa melebihi `1,0×` di `f595–597` dan tanpa melompati `P19 f607`: persingkat tahanan diam/slow-mo awal (cukup `~3–6 frame` ease-in ringan), lalu sambung mulus ke kecepatan asli `1,0×` sebelum tangan kiri turun (`f594+`) agar `f606–612` juga `1:1` dengan `P19`. **Edit gratis (0 kredit).** |
| 2 | `f571–f585` (`23,79–24,38 dtk`) | 10 | Gradien gelap bawah untuk teks penutup (`lum 105,77 → 81,79`) mulai turun saat gambar masih nyaris diam. | Kontras perubahan gelapnya lebih terasa karena gerak di frame masih sangat lambat. | **Sebaiknya** | Otomatis membaik bila temuan #1 diperpendek; kalau masih terasa berat, sedikit perlambat awal fade gradien gelap. **Edit gratis (0 kredit).** |
| 3 | `f126–f132` (`5,25–5,50 dtk`) | Inbox | Kursor berbentuk panah hitam (bukan ikon tangan pointer) saat berada di atas baris email yang bisa diklik. | Di web Gmail desktop biasanya berubah menjadi ikon tangan; perbedaan sangat kecil. | **Boleh** | Biarkan saja kecuali ingin memoles aset kursor. **Edit gratis (0 kredit).** |
| 4 | `f92–f96` (`3,83–4,00 dtk`) | Inbox | Blur gerak zoom cukup kuat saat kamera meluncur dari tampilan penuh Gmail ke baris email. | Wajar sebagai efek zoom cepat, hanya mencolok jika dijeda per frame. | **Boleh** | Tidak perlu diubah. |
| 5 | `f596` (`24,83 dtk`) | 10 | Ujung jari kiri tampak sangat tipis di atas tepi kanan buku saat tangan mulai turun. | Motion blur wajar; hanya terlihat di zoom 2×. | **Boleh** | Tidak perlu diubah. |
| 6 | `f623–f629`, `f637–f641` (`25,96–26,71 dtk`) | 10 | Tepi depan buku melintas agak mepet di depan ujung hidung (tidak menembus wajah; sama seperti `potongan-19`). | Jarak foreground sempit, hanya mengganggu jika dicermati per frame. | **Boleh** | Tidak perlu diubah. |

## Tiga perbaikan paling berharga
1. Perbaiki kurva kecepatan `f571–610` di Shot 10 (temuan #1) agar tidak ada rasa slow-mo awal maupun kejaran kecepatan di `f596–597` dan `f609–610`.
2. Pastikan transisi gradien gelap bawah teks penutup selaras dengan mulainya gerak di Shot 10 (temuan #2).
3. Opsional: ganti panah kursor menjadi ikon tangan saat hover di atas baris email (temuan #3).

## Yang tidak bisa dinilai penuh
- Rasa keseimbangan volume musik vs notifikasi, bunyi jatuh, dan klik secara subjektif tetap perlu didengar langsung dengan telinga manusia.
- `f155–570` dan `f651–719` tidak direview ulang penuh karena terverifikasi sama dengan `potongan-19`.

---

## Putusan

**BELUM LOLOS.**

Shot 1 (`f0–83`), transisi langsung ke Gmail dan klik email (`f84–154`), serta kebersihan frame antara (`f571–608`) sudah bagus dan siap dipakai. Satu-satunya penghalang adalah **kurva kecepatan `f571–610` pada Shot 10** (slow-mo `0,67 dtk` lalu menghentak `13,18 px/f` dan lonjakan `2,53 → 9,32 px/f` di `f609–610` karena `P19 f607` terlewat). Rapikan kurva tersebut dengan edit gratis lalu review ulang khusus `f571–615`.
