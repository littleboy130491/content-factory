# Review Putaran 9: Tadi Sudah Tertarik (Audit Ketat Klip Tanpa CG)

- **Video yang dinilai:** `edit/potongan-11.mp4` (30,0 dtk, 1280×720, 24 fps, AAC stereo).
- **Fokus:** lanjutan `review/putaran-8.md` dengan penilaian **lebih ketat**, khusus pada Shot 1 (`0,00–2,96 dtk`), Shot 10 (`23,79–30,00 dtk`), perbandingan wajah terhadap `refs/acuan/wajah.jpg`, kesinambungan Shot 1 → Shot 3, dan waktu suara ketukan/notifikasi/jatuhan.
- **Acuan bukti:** `review/frame-11/` (`semua.jpg`, `shot-01.jpg`, `shot-10.jpg`), `refs/acuan/wajah.jpg`, ekstraksi frame 24 fps Shot 1 & Shot 10 (genggaman, proses turun `1,75–2,54 dtk`), uji kemiripan/pengulangan frame Shot 10, perbandingan wajah & Shot 1→3, serta analisis bandpass audio (`700–1700 Hz`, `>2,2 kHz`, `<450 Hz`) dibanding `potongan-10.mp4`.

---

## Ringkasan cepat

Menghapus buku 3D putar adalah keputusan tepat: **tidak ada lagi kesan objek komputer menempel atau fisika putaran palsu**. Gestur mengetuk buku ke telapak tangan jauh lebih manusiawi, relatable, dan sesuai nada humor datar seri ini. Jumlah jari, genggaman, wajah terhadap bible, dan kesinambungan Shot 1 → Shot 3 juga rapi.

Namun dengan standar ketat, **Shot 10 (`23,79–30,00 dtk`) masih memunculkan rasa berulang/mekanis seperti GIF** karena ketukan terus berjalan tanpa jeda pada tempo hampir seragam (`~0,55–0,60 dtk`) selama 6,2 detik penuh — ditambah suara ketukan menonjol di 2 detik terakhir (`28,18 / 28,74 / 29,30 dtk`). Selain itu, **jatuhnya buku di Shot 1 tampak jelas diletakkan dengan sengaja**, bukan terlepas tidak sengaja.

---

## Pemeriksaan 5 poin utama

### 1. Shot 1 (`0,00–2,96 dtk`) — Genggaman, ketukan, reaksi, pelepasan, dan pendaratan
- **Cara memegang & jumlah jari (`s1_grip.jpg`):** benar dan bersih. Tangan kanan menempelkan 4 jari rata di sampul depan (ibu jari menahan di belakang buku), telapak tangan kiri menunjukkan 5 jari normal. Tidak ada buku menembus tangan atau jari berlebih.
- **Notifikasi & menoleh:** denting notifikasi muncul tepat di **`0,86 dtk`** (`+22,0 dB` pada `700–1700 Hz`, sesuai target `0,84 dtk`), diikuti reaksi menoleh ke laptop pada **`~0,95–1,05 dtk`** (~0,15 dtk waktu refleks yang sangat alami).
- **Apakah jatuhnya tampak tidak disengaja?** **Tidak.** Pada `1,33–2,08 dtk` (`s1_drop_zoom.jpg`), kedua tangan secara sadar membalik buku mendatar lalu menurunkannya pelan sampai ~10 cm di atas meja sebelum melepaskannya di `2,125 dtk`. Secara cerita baru ini masih masuk akal (ia buru-buru menaruh buku karena tertarik pada email), tetapi **tidak** terbaca sebagai kecelakaan/terlepas tidak sengaja.
- **Pendaratan `1,9–2,4 dtk` (`s1_drop_zoom.jpg`):**
  - `f052` (`2,125 dtk`): buku meluncur turun sudut kanan lebih dulu ke dekat laptop; tangan kanan sempat membuka turun agak mendadak.
  - `f053` (`2,167 dtk`): sudut buku menyentuh meja agak miring di tepi kanan kipas contoh warna.
  - **`f054` (`2,208 dtk`)**: dalam 1 frame, buku langsung **mendatar dan berputar ~25° ke kanan**, sedikit menjauh dari kipas warna. Pada kecepatan normal cepat lewat tertutup bunyi jatuh, tetapi saat ditinjau ketat terasa sedikit "nempel/snap" khas AI.
  - `f043–f062` (`1,75–2,54 dtk`): tangan kiri sempat menggantung kaku berbentuk cakar di udara saat buku ditaruh.

### 2. Shot 10 (`23,79–30,00 dtk`) — Genggaman, jumlah jari, konsistensi buku, dan ritme ketukan
- **Genggaman & jumlah jari (`s10_grip.jpg`):** bersih — 4 jari tangan kanan di sampul depan, 5 jari tangan kiri normal. Buku konsisten (ukuran, ketebalan, warna abu-biru, pita pembatas tipis di sudut atas).
- **Apakah berulang seperti mesin / loop?**
  - Uji pencocokan piksel menunjukkan **bukan loop reverse/copy-paste identik** (`MAE 3,61–6,90`, tidak pernah `0,00` sesudah `f023`), tetapi **ritme geraknya sangat monoton dan mekanis** sepanjang **6,2 detik penuh**: ketukan ayun buka-tutup terus-menerus tanpa satu pun jeda, tanpa variasi kuat-lemah, dan posisi kepala/bahu hampir sama persis (hanya satu kedipan pelan di `~28,5 dtk`).
  - Pada tontonan pertama, 2–3 detik pertama (`23,8–26,5 dtk`) terasa sangat natural. Mulai **`~27–30 dtk`**, penonton awam sangat mungkin merasa *"kok ngetuknya terus-terusan kayak GIF / robot?"* — apalagi puncak suara ketukan di `28,18`, `28,74`, dan `29,30 dtk` justru makin menonjol tepat di bawah logo `IMAJINER`.

### 3. Wajah Shot 1 & Shot 10 dibanding `refs/acuan/wajah.jpg`
- **Cocok.** Pada perbandingan `faces_v4.jpg` (`S1 0,3 / 1,5 / 2,7 dtk` dan `S10 25,0 / 28,5 dtk`), garis alis, jembatan hidung, jarak mata, rahang, telinga, potongan/belahan rambut beserta helai dahi, warna kulit, dan usia sesuai dengan foto bible. Kedipan di `28,5 dtk` natural.

### 4. Kesinambungan Shot 1 → Shot 3 (`s1_vs_s3.jpg`)
- **Konsisten dan meyakinkan.** Letak buku di akhir Shot 1 (`2,88 dtk`) dan awal Shot 3 (`4,35 dtk`) sama persis (rebah sejajar laptop tepat di kanan kipas contoh warna). Perpindahan tangan kanan dari atas buku (`2,88 dtk`) ke trackpad (`4,35 dtk`) dan tangan kiri ke area keyboard sangat wajar terjadi selama jeda kotak masuk (`1,37 dtk`). Posisi duduk dan isi ruangan kuning cocok.

### 5. Pengukuran waktu suara ketukan, notifikasi, dan jatuhan (vs `potongan-10`)
- **Shot 1 (`700–1700 Hz`):**
  - Ketukan pertama: **`0,38 dtk`** (`+10,1 dB`) — pas dengan momen buku menempel telapak di `f10` (`0,38 dtk`).
  - Notifikasi: **`0,86 dtk`** (`+22,0 dB`, sesuai target `0,84 dtk`).
  - Jatuhan buku: **`2,22–2,34 dtk`** (`+12,3` s.d. `+13,8 dB`) — onset `2,22 dtk` pas tepat saat buku rebah rata (`f054 2,208 dtk` → `f055 2,250 dtk`), namun ekor energinya cukup panjang (`~120–140 ms`, perlu dicek telinga apakah terasa seperti sekali bentur bersih atau agak bergema).
- **Shot 10 (`700–1700 Hz`):**
  - Terdeteksi puncak ketukan di `25,54` (`+3,3 dB`), `26,62` (`+3,4 dB`), **`28,18` (`+2,9 dB`), `28,74` (`+8,1 dB`), dan `29,30 dtk` (`+5,0 dB`)** — jeda teratur **`0,56 dtk`** di 2 detik terakhir.

---

## Daftar temuan

| # | Waktu & frame | Shot | Tingkat | Catatan & perbaikan | Biaya |
|---|---|---|---|---|---|
| 1 | `23,79–30,00 dtk` (paling terasa `27–30 dtk`) | 10 | **Wajib** | Meski bukan copy-paste piksel identik (`MAE 3,61–6,90`), ketukan buka-tutup buku berjalan **non-stop dan seragam** tanpa jeda selama 6,2 detik penuh (posisi kepala/bahu hampir tak berubah), diperkuat bunyi ketukan teratur `0,56 dtk` di `28,18 / 28,74 / 29,30 dtk` tepat di bawah logo `IMAJINER`. Penonton awam bisa merasa seperti GIF/robot di akhir. **Perbaikan:** paling murah lewat **edit** — kecilkan atau hentikan SFX ketukan di `27,8–30,0 dtk` dan buat 2–3 ketukan pertama lalu perlambat/potong ke pose diam wajar (atau tahan 2 detik lebih pendek bila bisa). Kalau ingin gerak paling alami, **klip ulang** Shot 10 dengan arahan: ketuk 2–3 kali dengan jeda tak teratur, lalu berhenti dan sandar santai di bawah logo. | Edit gratis (opsi terbaik penuh: klip ulang berbayar) |
| 2 | `1,33–2,25 dtk` (`f033–f055`) | 1 | **Sebaiknya** | Jatuhnya buku jelas tampak **sengaja diletakkan**, bukan terlepas tidak sengaja. Tetap masuk akal untuk cerita baru (buru-buru menaruh buku karena tertarik email), namun putuskan apakah pemilik menerima makna "sengaja ditaruh" atau memang tetap ingin "jatuh tak sengaja". | Terima (0 kredit) atau klip ulang berbayar |
| 3 | `1,75–2,54 dtk` (`f043–f062`) | 1 | **Sebaiknya** | Tangan kiri sempat menggantung kaku berbentuk cakar di udara selama buku diletakkan ke meja. Terlihat bila diperhatikan; tidak terlalu mengganggu karena mata penonton berpindah ke wajah dan laptop. | Klip ulang berbayar (hanya jika Shot 1 diganti untuk Temuan 2) |
| 4 | `2,22–2,34 dtk` & `28,18–29,30 dtk` (audio) | 1 & 10 | **Sebaiknya** | Ekor bunyi jatuh buku agak panjang (`~120–140 ms` di `700–1700 Hz`), dan bunyi ketukan Shot 10 terdengar makin menonjol di 2 detik terakhir di bawah logo `IMAJINER`. Dengarkan dengan telinga manusia; bila mengganggu, pendekkan ekor thud dan redam volume ketukan `28–30 dtk`. | Edit audio gratis |
| 5 | `2,167–2,208 dtk` (`f053–f054`) | 1 | **Boleh dibiarkan** | Pada frame benturan, buku sempat melompat rata/berputar ~25° dalam 1 frame. Cepat tertutup bunyi jatuh di kecepatan normal; hanya tampak saat dijeda. | Tidak perlu |
| 6 | `0,00–1,00 dtk` | 1 | **Boleh dibiarkan** | Ujung pita pembatas hitam tipis tampak di tepi atas buku selama ketukan lalu tersembunyi di bawah tangan saat rebah. Cukup wajar di kecepatan normal. | Tidak perlu |

---

## Putusan

**Belum lolos.**

Menghapus buku 3D putar sudah membuang seluruh masalah "kesan CG/fake" dan menghasilkan tampilan wajah, genggaman, serta kontinuitas Shot 1 → Shot 3 yang sangat bagus. Namun dengan standar ketat agar penonton awam tidak merasa janggal pada tontonan pertama, **Temuan 1 (Wajib)** pada Shot 10 — ritme ketukan non-stop yang terasa mekanis/seperti GIF selama 6,2 detik penuh dan makin dipertegas oleh ketukan audio `28,18 / 28,74 / 29,30 dtk` di bawah logo `IMAJINER` — perlu dibereskan dulu (minimal diredam/divariasikan lewat edit gratis, atau dibuat ulang dengan jeda alami setelah 2–3 ketukan). Pemilik juga perlu mengonfirmasi apakah **Temuan 2** (buku di Shot 1 jelas *diletakkan sengaja*, bukan *terlepas tak sengaja*) bisa diterima.
