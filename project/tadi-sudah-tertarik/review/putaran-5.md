# Review Putaran 5: Tadi Sudah Tertarik

- **Video yang dinilai:** `edit/potongan-6.mp4` (30,0 dtk, 1280×720, 24 fps, AAC stereo).
- **Cakupan:** lanjutan langsung dari `review/putaran-4.md`, khusus memeriksa 5 perubahan baru:
  1. Shot 1 (`0,00–2,96 dtk`): notifikasi `~0,98 dtk`, menoleh `~1,2 dtk`, jatuh tidak sengaja, dan pose tangan/wajah sampai cut.
  2. Shot 2, 4, dan 9 (`2,96–4,33`, `5,54–11,63`, `21,08–23,79 dtk`): tampilan Gmail desktop berbahasa Indonesia dan keterbacaan di ponsel.
  3. Shot 7 (`15,25–19,58 dtk`): lebih pendek 6 frame, serta ikon Gmail pada tab browser di Shot 6–8.
  4. Shot 10 (`23,79–30,00 dtk`): klip baru (buku diam → disentil tangan kiri `~24,75 dtk` → buku 3D `~25,15 dtk`), tepi rambut, warna pot tanaman, dan waktu teks penutup (`24,5` & `25,25 dtk`).
  5. Seluruh titik potong dan waktu audio notifikasi/jatuh (dibanding `potongan-5.mp4`).
- **Acuan bukti:** `review/frame-5/` (`semua.jpg`, `shot-01.jpg`, `shot-10-awal.jpg`), ekstraksi frame 24 fps Shot 1 & Shot 10, timing teks 10 fps, perbandingan warna pot, pemutaran segmen video, dan analisis audio/scene cut `ffmpeg`.

---

## Ringkasan pemeriksaan per poin

### 1. Shot 1 (`0,00–2,96 dtk`) — Jatuh tidak sengaja & pose akhir
- **Sebab-akibat & kesan jatuh:** **Sangat berhasil, terbaca 100% tidak sengaja dan lucu.** Denting notifikasi muncul di **`1,00 dtk`** (`+21,1 dB` pada `>2 kHz` dibanding `potongan-5`, selaras dengan target `0,98 dtk`). Sekitar `1,17 dtk`, alis terangkat, kepala menoleh ke laptop, dan mulut sedikit terbuka (~0,17 dtk waktu refleks manusia). Buku oleng dan meluncur lepas di `1,67–1,83 dtk` sementara telunjuk tetap terangkat kaku di udara, lalu menghantam meja di **`2,00–2,03 dtk`** (selaras dengan lonjakan suara jatuh di `2,02 dtk` `+5,0 dB` dan `2,10 dtk` `+6,2 dB`).
- **Pose tangan & wajah hampir diam (`2,04–2,92 dtk`):** **Bukan gambar beku dan bukan gerak diputar mundur.** Hasil pengukuran frame ke frame (`f050–f071`) menunjukkan gerak/grain mikro hidup (`face MAE 0,54–0,79`, `hand MAE 0,66–1,25`, tidak pernah `0,00`). Secara rasa di kecepatan normal, pose telunjuk terangkat dengan mulut terbuka terbaca sebagai jeda kaget/bengong yang komedik. Hanya karena ditahan hampir 0,9 detik penuh tanpa berkedip, sebagian penonton yang sangat jeli mungkin merasa agak kaku di ujung (`2,6–2,9 dtk`).

### 2. Shot 2, 4, dan 9 — Gmail desktop berbahasa Indonesia
- **Kemiripan dengan Gmail asli:** **Sangat meyakinkan.** Tombol biru `Tulis`, highlight pill `Kotak Masuk 12`, `Berbintang`, `Ditunda`, `Terkirim`, `Draf 3`, `Selengkapnya`, `Label +`, tab `Utama` / `Promosi 6 baru` / `Sosial`, bilah `Telusuri email`, huruf tebal untuk email belum dibaca, chip `Kotak Masuk x`, tombol biru split `Kirim | ▼` beserta ikon toolbar (termasuk `A`, lampiran, tautan, emoji, Drive, gambar, mode rahasia, tanda tangan), dan ikon segi delapan `!` untuk `Laporkan spam` semuanya sesuai Gmail desktop berbahasa Indonesia saat ini.
- **Keterbacaan di ponsel:** **Sangat jelas.** Termasuk notifikasi spam di Shot 9 (`23,4 dtk`): kamera mendekat ke sudut kiri bawah sehingga snackbar gelap `Percakapan ditandai sebagai spam. | Urungkan | ×` tampil besar, kontras tinggi, dan mudah terbaca di ponsel.

### 3. Shot 7 (`15,25–19,58 dtk`) & ikon tab Shots 6–8
- Isi Shot 7 utuh meski dipendekkan 6 frame (`4,33 dtk`), tidak terasa terburu-buru.
- Pada `st_15.5.png` (Shot 7), tab browser ke-2 (`20 set workstation siap kirim`) sudah memakai **ikon Gmail M** yang rapi (dan tab 1 memakai ikon hijau spreadsheet untuk `Denah lantai 5 – Rev 2`).

### 4. Shot 10 (`23,79–30,00 dtk`) — Klip baru, sentilan, transisi 3D, rambut, pot, dan teks
- **Sentilan tangan kiri (`24,50–25,08 dtk`):** anatomi dan jumlah jari tangan kiri rapi; jari memegang sudut kanan buku diam, menyentil halus (`24,67–24,79 dtk`), lalu turun alami ke tepi meja (`24,83–25,46 dtk` dan seterusnya). Ekspresi wajah tetap datar/fokus sampai detik 30.
- **Pergantian buku asli → buku 3D (`25,125 → 25,167 dtk`):** saat dijeda per frame, `25,125 dtk` menampilkan tepi kertas putih terang agak membulat, lalu `25,167 dtk` langsung berganti ke sisi punggung biru-abu gelap buku 3D yang lebih tegas. Namun **titik tumpu jari terkunci rapat di posisi yang sama**, buku sudah mulai berputar cepat, dan fokus mata penonton turun ke teks kalimat kedua (`25,3 dtk`), sehingga pada kecepatan normal peralihan ini **tidak mengganggu / nyaris tidak terlihat**.
- **Tepi rambut dekat buku:** bersih, tidak ada lubang, rambut terpotong, maupun kedipan.
- **Warna pot tanaman:** konsisten terakota hangat (`Shot 1 RGB [147,6, 107,0, 59,9]` vs `Shot 10 RGB [106,1, 77,0, 50,0]` — sedikit lebih gelap saja karena bayangan lengan/framing Shot 10, rona warnanya sama).
- **Teks penutup (`10 fps`):**
  - Kalimat 1 (`Website Anda malah bikin kesempatan melayang?`): mulai fade-in `24,5–24,6 dtk`, penuh `24,8–27,4 dtk` (~**2,6 dtk**).
  - Kalimat 2 (`Segera konsultasikan dengan ahlinya.`): mulai fade-in `25,3–25,4 dtk`, penuh `25,5–27,4 dtk` (~**1,9 dtk**).
  - Logo `IMAJINER`: masuk `28,0–28,1 dtk`, penuh hingga `30,0 dtk` (~**1,9 dtk**).
  - Gradasi gelap bawah kuat dan rata; teks dan logo terbaca jelas di ponsel.

### 5. Titik potong & audio
- Semua titik potong terdeteksi bersih oleh `ffmpeg`, tanpa kilatan maupun frame hitam: `2,958`, `4,333`, `5,542`, `11,625`, `12,750`, `15,250`, `19,583`, `21,083`, dan `23,792 dtk`.
- Audit teknis audio: `LRA 6,8 LU`, `True Peak -2,8 dBFS`. Onset notifikasi (`1,00 dtk`) dan benturan buku (`2,02 / 2,10 dtk`) selaras dengan gambar.

---

## Daftar temuan

| # | Waktu | Shot | Tingkat | Catatan & perbaikan | Biaya |
|---|---|---|---|---|---|
| 1 | `2,04–2,96 dtk` | 1 | **Sebaiknya** | Pose kaget/telunjuk terangkat diam hampir 0,9 dtk tanpa kedipan — terbaca lucu, tapi jika ingin ritme lebih sigap dan bebas kesan kaku di ujung, pangkas `~0,25–0,3 dtk` dari ekor Shot 1 (kembalikan ke Shot 7 agar tetap 30 dtk). | Edit gratis |
| 2 | `25,125–25,167 dtk` | 10 | **Boleh dibiarkan** | Transisi 1 frame dari tepi putih terang buku asli ke punggung biru-abu gelap buku 3D; hanya terlihat saat dijeda. Opsi bila sempat: putar fase awal buku 3D ~90° agar masuk di sisi putih. | Edit / render 3D lokal (0 kredit) |
| 3 | `2,000–2,167 dtk` | 1 | **Boleh dibiarkan** | Sedikit perubahan kilap tipis tepi buku saat mendarat dan berganti ke buku asli; hanya terlihat saat dijeda. | Tidak perlu |
| 4 | `5,54–11,63 dtk` & `22,8–23,4 dtk` | 4 & 9 | **Boleh dibiarkan** | Avatar pengirim terpotong setengah di tepi kiri zoom Shot 4; tooltip `Laporkan spam` sedikit menutupi bagian atas angka `20` (wajar di Gmail); baris `Servis AC Berkala` di Shot 9 tampak kuning pucat tanpa status hover/pencarian. | Tidak perlu |
| 5 | `24,6–24,8 dtk` | 10 | **Boleh dibiarkan** | Di ~0,15 dtk awal fade-in kalimat 1 sebelum gradasi gelap selesai masuk, bagian kiri sedikit terang di atas kertas putih; segera tegas di `24,8 dtk`. | Tidak perlu |

Tidak ada temuan tingkat **Wajib**.

---

## Putusan

**Lolos (siap dikirim).**

Perbaikan dari masukan pemilik — tampilan Gmail desktop berbahasa Indonesia beserta toast spam yang terbaca jelas, jatuhnya buku Shot 1 yang benar-benar terasa tidak sengaja, serta Shot 10 yang dimulai dari buku diam lalu disentil tangan kiri — semuanya berhasil dengan baik dan tidak menyisakan temuan **Wajib**. Sebelum final/render 720p, cukup sisakan pengecekan telinga manusia untuk rasa musik dan kealamian SFX (denting notifikasi `1,00 dtk`, bunyi jatuh buku `2,02 dtk`, serta apakah ada suara sentilan halus di `~24,75 dtk`).
