# Log keputusan

- **26 Des 2026.** Pemilik mengirim animatic v3 dan meminta visual bible dulu.
- Tokoh: lebih muda, tampan, polo shirt. Dipilih A, polo navy.
- Buku diputar di ujung telunjuk seperti bola basket, tanpa pulpen.
- Website FurniSolusi: halaman dari arsip `outputs/tadi-sudah-tertarik/furnisolusi-homepage`, tanpa perubahan.
- Ruangan polos dinilai terlalu kosong. Dipilih tembok kuning cerah dengan isi ruangan baru.
- Shot 8: tangan dikeluarkan dari frame karena dua percobaan menghasilkan gestur yang salah.
- Email dan pencarian memakai antarmuka sendiri, bukan Gmail dan Google.
- Nano Banana 3 mencapai batas pemakaian; semua gambar dibuat dengan Nano Banana 2.1, 0 kredit.

- 26 Des 2026: teks penutup tetap dua kalimat: "Website Anda malah bikin kesempatan melayang?" lalu "Segera konsultasikan dengan ahlinya.", kemudian logo.
- 26 Des 2026: putaran buku dinilai tidak natural. Buku buatan AI di shot 1 dan 10 diganti buku 3D yang kaku (`edit/buku.py`). Notifikasi kini berbunyi saat buku masih berputar dan menjadi penyebab buku jatuh.
- 26 Des 2026: close-up shot 5 dibuat ulang karena tokohnya terlihat seperti orang lain. Acuannya sekarang gambar shot 3, bukan potret tokoh (rambut di potret berbeda).
- 26 Des 2026: pemilik meminta tampilan email seperti Gmail asli (menggantikan antarmuka sendiri), buku jatuh karena hilang keseimbangan, dan adegan akhir dimulai dari buku yang diam. Shot 1: telunjuk tetap terangkat. Shot 10: klip baru 10-c, buku disentil tangan kiri. Tambahan izin 21 kredit, batas draf 58, terpakai 44.
- 26 Des 2026: pemilik menilai putaran buku terlalu cepat untuk sentuhan ringan dan meminta kedua adegan masuk akal secara fisika; kredit boleh dipakai untuk mengulang. Klip 10-d (dorongan tangan lebar, 7 kredit) gagal: buku miring, tidak berputar. Dipakai klip 10-c dengan buku 3D sejak sentilan: 0,8 putaran/dtk, melambat 0,13 tiap detik. Shot 1: 1,45 putaran/dtk (dulu 2,7), jatuh dengan gravitasi dan kecepatan lepas yang menyambung. Terpakai 51 dari 58.
- 26 Des 2026: pemilik melihat wajah tokoh menjauh dari bible. Sebab: keyframe shot 1 sudah meleset dan dijadikan patokan shot lain. Keyframe 01, 03, 05, 10 dibuat ulang langsung dari refs/acuan/wajah.jpg (0 kredit); versi lama di refs/kandidat/wajah-bergeser/. Pemilik menyetujui pembuatan ulang dengan fokus kualitas terbaik: 4 klip 720p, 51 kredit, semua percobaan pertama. Klip 01 dan 10 dibuat tanpa buku, buku 3D ditambahkan penuh (edit/buku720.py). Total 102 kredit. Shot 8 (dari belakang) masih 360p.

## 26 Des 2026: masukan potongan-9
- Owner: kurang mulus, perlu ekspresi malas setelah melihat website lalu baru tandai spam; putaran akhir seperti slow motion; putaran awal tidak natural.
- Diukur dari dua rekaman orang memutar buku: sekitar 3 putaran/detik, miring 5-10 derajat, oleng mengikuti putaran, blur kuat. Potongan-9 hanya 0,5-1,5 putaran/detik dan hampir datar.
- Putaran baru: awal 2,4 melambat ke 1,7 putaran/detik sebelum jatuh; akhir 2,3 melambat ke 1,6. Ujung jari bergerak kecil mengikuti putaran dan tampak di depan sisi bawah buku. Tangan kiri turun lebih cepat setelah menyapu.
- Foto kunci ekspresi malas: refs/keyframe/shot-08-malas.jpg (0 kredit). Usul: menggantikan adegan dari belakang bahu; menunggu jawaban owner.
- Owner setuju: close-up wajah malas menggantikan adegan dari belakang bahu (9 kredit, sekali jadi; total 111). Klip klip-720/08-b.mp4, shot 08 kini 19,13-21,08 dtk. Potongan-10 dikirim ke reviewer putaran 8.
- Putaran 8: lolos tanpa temuan Wajib. Saran reviewer memperlambat shot 10 ke 1-1,5 putaran/detik tidak diikuti: owner sudah menilai laju itu seperti slow motion. Potongan-10 dikirim ke owner.
- Owner atas potongan-10: putaran masih tidak natural, jari tidak tampak menempel. Dibanding rekaman asli: jari kita lurus kaku seperti tiang dan bukunya papan kaku; di rekaman asli tangan miring dan terus bergerak, halaman lentur. Tidak bisa diperbaiki dengan mengatur angka putaran; perlu klip tangan baru. Usul: ganti gerakan menjadi mengetuk-ngetuk buku ke telapak (refs/kandidat/shot-01-ketuk.jpg, 0 kredit). Menunggu owner.
- Owner setuju mengganti putaran buku dengan mengetuk-ngetuk buku (sampai 33 kredit). Klip 01-b (12) dan 10-b (21), dua-duanya sekali jadi; total proyek 144 kredit. Suara ketukan dan jatuhan diambil dari klip. Potongan-11 dikirim ke reviewer putaran 9.
- Reviewer putaran 9: potongan-11 belum lolos (ketukan seragam). Owner: "batalkan saja, gak menarik". Gerakan mengetuk buku dibatalkan; kembali ke putaran buku.
- Owner minta Omni diberi contoh orang memutar buku dari YouTube. Dipilih: "How I learn to Spin a Book on Fingers" (youtube.com/watch?v=GVyf4QRARTI) 155,35-158,35 dtk: hanya tangan, tanpa wajah. Berkas kerja /tmp/ref-buku/acuan-putar-buku.mp4, hanya acuan gerak, tidak masuk video dan tidak masuk repo.
- Klip acuan pertama (GVyf4QRARTI) tidak diunggah: Flow meminta pernyataan hak, dan videonya tidak berlisensi pakai ulang. Diganti klip Creative Commons (refs/gerak/LISENSI.md).
- Uji 3 kredit 360p (mode Ingredients: foto awal + video acuan): BERHASIL sejak detik 1,5; sekitar 3 putaran/detik, jari menempel, tangan ikut mengoreksi. Detik 0-1,5 salah (tangan tertukar saat mendorong). Total 147 kredit. Klip klip-draf/10-uji-putar.mp4.

## 2026-12-26: Potongan 12, putaran buku dari klip Omni (tanpa CG)
- Owner menyetujui 36 kredit. Terpakai 4 × 9 kredit, 720p; total 183.
- `01-p` (gambar melayang + referensi CC langsung) **ditolak sendiri**: putaran lambat, punggung buku tidak pernah terlihat, sudut buku berubah bentuk.
- `10-p`: referensi gerak = bagian bagus uji 360p kita sendiri (`refs/gerak/putar-sendiri.mp4`), gambar pembuka = frame pertamanya yang dipertajam Nano Banana. Hasil ±3 putaran/detik, jari menempel.
- `01-j` (jatuh) dan `10-d` (dorong dari diam): mode Frames, frame awal/akhir diambil dari klip `10-p` sehingga sambungannya persis.
- Ikon notifikasi buatan AI di sisi luar tutup laptop (`01-j`) dihapus di `edit/susun.py` (`putar()`).
- Gerakan mengetuk buku (potongan 11) dibatalkan owner.

## Potongan 13 (2026-12-26, 0 kredit)
Menjawab `review/putaran-10.md` dengan memotong ulang klip yang ada, tanpa klip baru:
- Shot 10: dipotong sebelum jari kiri naik ke bawah buku, disambung ke bagian tangan kiri turun. Dua frame jeda saat dorongan dibuang. Buku diam lebih lama 9 frame. Putaran akhir mengulang 21 frame yang sefase.
- Shot 1: dibuka dari `10-p` frame 4-34 (bukunya utuh), lalu `01-j` frame 3-42. Lima frame bagian tangan terbuka sesudah jatuh hilang; notifikasi 1,41 dtk, jatuh 2,55 dtk.
- `edit/sambung.py`: menambal sudut sampul yang gompal (6 frame) dan menghaluskan sambungan klip.
- Reviewer putaran 11: LOLOS (4 catatan Boleh). Dikirim ke pemilik.

## Potongan 14 (2026-12-26, 0 kredit)
- Permintaan pemilik: kalimat penutup muncul satu per satu, bukan berbarengan. Kalimat 1 di 24,05-26,05 dtk, kalimat 2 di 26,10-27,85 dtk, posisi sama, lalu logo. Gambar dan suara lain tetap.
- Reviewer putaran 12: LOLOS. Dikirim ke pemilik.

## Potongan 15 (2026-12-26, 0 kredit)
- Pemilik: bagian logo patah-patah. Penyebab: klip 10-p menyentakkan kepala dan badan ~5 px tiap 7 frame (warisan video acuan yang diulang), 8 kali di 27,8-29,8 dtk. Dihilangkan di `edit/sambung.py` (`tenang`), buku tetap kaku mengikuti jari. Hentakan kecil kepala saat mendorong (25,5 dtk) ikut dihaluskan. Fade logo 0,3 menjadi 0,6 dtk.
- `edit/cek-sentakan.py`: ukuran sentakan untuk semua adegan orang.

## Potongan 16 (2026-12-26, 0 kredit)

- Pemeriksa menolak potongan 15 (putaran 13): jari kanan dan leher masih menyentak tiap 7 frame. Sebabnya klip `10-p.mp4` meniru lompatan ulang dari video acuannya.
- Mulai sekitar 27 detik, tokoh, tangan, dan ruangan memakai satu gambar dasar yang bergerak halus; hanya buku yang diambil dari klip, sebagai benda kaku (`tenang` di `edit/sambung.py`).
- Sambungan dipindah ke frame 629 (26,2 detik), saat tangan kiri turun di kedua klip. Buku ditempel utuh memakai siluetnya sendiri supaya tidak melengkung dan lampu tidak ikut tertarik (`luluh`).
- Hasil ukur bagian logo (frame 655–720), sentakan maksimum: jari 2,45 px, tangan 2,1 px, leher 0,16 px, kepala 0,12 px. Denyut 7 frame hilang.
- Suara, teks, dan durasi sama dengan potongan 14.
- Reviewer putaran 14: BELUM LOLOS. Sentakan di bagian logo hilang, tetapi tangan kiri melompat di sambungan frame 629.

## Potongan 17 (2026-12-26, 0 kredit)
- Sambungan frame 629 (26,2 dtk) tidak lagi dihaluskan. Di situ sekarang ada pergantian ke bidikan lebih dekat (1,27x, maju pelan sampai 1,33x), bersamaan dengan pergantian kalimat. Maju pelan itu juga membuat bagian logo tidak terasa seperti foto.
- Kalimat 1 di 24,05-26,15 dtk, kalimat 2 di 26,21-27,90 dtk. Suara tidak berubah; frame 0-574 sama dengan potongan 16.
- Pelajaran: bila posisi tangan dua klip berbeda, ganti bidikan; jangan dihaluskan.
- Reviewer putaran 15: LOLOS (3 catatan Boleh). Dikirim ke pemilik.

## Masukan pemilik atas potongan 17 (2026-12-26)
- Buku diganti yang lebih tipis; posisi jatuh jangan terlalu rapi; buku dan posisinya sama di adegan berikutnya; di akhir, jari penopang mengayun di awal karena kecepatan putaran datang dari jari itu, tangan satunya hanya memberi momentum awal.
- Temuan: buku di shot 1 biru, di shot 3 abu-abu, tebal, dan rebah rapi.
- Gambar kunci baru (0 kredit): `shot-10-tipis-awal`, `shot-01-tipis-jatuh`, `shot-03-tipis`. Dasarnya gambar asli `shot-10-putar-awal.jpg`, yang warnanya lebih cerah dan lebih dekat ke shot 3.
- Acuan gerak ayunan jari: `refs/gerak/ayun-jari-cc.mp4`. Frame-nya berulang (webcam lambat); buang frame kembar sebelum diunggah agar sentakannya tidak ditiru.
- Rencana: 4 klip 720p x 9 = 36 kredit, ditambah uji 360p dan cadangan ulang, batas 54. Menunggu persetujuan.

## Potongan 18 (2026-12-26)
- Pemilik menyetujui buku tipis, posisi jatuh, dan kredit sampai 54.
- Klip baru 720p: `03-t` (9), `10-t` (18, 6 detik tanpa sambungan), `01-t` (9). Uji 360p: dua kali gagal di Flow (3+3, dikembalikan menurut pesan Flow), dua kali jadi (3+3). Terpakai bersih 42 dari 54; total proyek 225 (231 di kredit.log sebelum pengembalian).
- Mode Ingredients dengan video orang utuh sebagai acuan mengambil ruangan dan orang dari video itu, jadi ditolak. Yang berhasil: mode Frames dari gambar pembuka, dengan ayunan jari dijelaskan lewat teks. Klip acuan juga gagal dibuat bila bukan 16:9 dan tepat 3 detik.
- Tanaman kecil di belakang jari dihilangkan dari gambar kunci lebar supaya ujung jari terbaca.
- `edit/warna.py`: warna klip Omni yang meredup disamakan per frame dengan gambar kunci; oleng dan jatuh dipercepat dua kali dengan blur gerak.
- Dikirim ke reviewer putaran 16.
- Reviewer putaran 16: LOLOS, 1 Sebaiknya: ayunan jari di awal shot 10 masih terlalu halus.
- Saldo Flow 634, jadi dua percobaan gagal memang dikembalikan (kredit.log dikoreksi -6).

## Potongan 19 (2026-12-26)
- Klip baru `10-k` (9 kredit; total proyek 234, terpakai 51 dari izin 54): ayunan jari lebar setelah dorongan kecil, berakhir di frame 66 klip `10-t` sehingga sambungannya di gambar yang sama. Bagian lambatnya dipercepat dua kali.
- Dikirim ke reviewer putaran 17.
- Reviewer putaran 17: LOLOS (2 catatan Boleh). Dikirim ke pemilik.

## Potongan 20 (2026-12-26, 0 kredit)
- Masukan pemilik atas potongan 19: "detik 4-5 tidak perlu menampilkan orang klik, langsung saja buka emailnya. di bagian akhir saat mau mutar sepertinya tidak smooth".
- Shot 03 (tangan mengklik) dihapus. Shot 01 +13 frame putaran di depan; shot 02 jadi 49 frame: kursor menuju email FurniSolusi, klik, email langsung terbuka di bingkai yang sama. Mulai frame 133 semua waktu tetap.
- Awal putaran akhir: frame tahan yang bolak-balik dan lompatan kecepatan mendadak diganti satu kurva kecepatan halus (`lentur` di `edit/warna.py`): diam, naik ke 1x saat tangan kiri lepas, sampai 1,8x di jeda, kembali 1x saat jari mengayun.
- Encoder AAC 192k menimbulkan bunyi klik di 13,8 dtk (puncak +4,4 dBFS); diganti 320k. Periksa puncak suara di berkas mp4, bukan hanya di wav.
- Dikirim ke reviewer putaran 18.
- Reviewer putaran 18: BELUM LOLOS (Wajib: awal shot 10 terasa beku lalu tangan kiri menghentak). Versi itu disimpan sebagai `potongan-20a.mp4`.
- Perbaikan (0 kredit): shot 10 mulai 4 frame lebih lambat (frame 575); diam ke hampir kecepatan asli dalam 9 frame, tangan turun 0,85x, jeda paling cepat 1,14x, 1x mulai frame klip 25. Gelap di bawah teks mulai setelah gerak. Dikirim ke reviewer putaran 19.
- Reviewer putaran 19: LOLOS tanpa temuan Wajib atau Sebaiknya. Dikirim ke pemilik.

## Masukan pemilik atas potongan 20 (2026-12-26)
- "bagian akhir masih aneh, buku itu tidak mudah berdiri seimbang tanpa dipegang tangan satunya, tangan satunya akan memberi sedikit putaran awal untuk diteruskan jari. mirip seperti sepeda di mana di awal butuh dorongan dari kaki"
- Temuan: di klip `10-k` tangan melepas buku saat nyaris diam, lalu ada jeda sekitar setengah detik sebelum jari mengayun. Tidak bisa diperbaiki lewat edit. Acuan `ayun-jari-cc.mp4` menunjukkan buku sudah berputar saat dilepas.
- Gambar pembuka baru (0 kredit): `shot-10-tipis-pegang.jpg`, tangan kiri benar-benar memegang tepi buku. Prompt: `omni-shot-10-kayuh.txt`. Bagian lain potongan 20 tidak dipermasalahkan.
- Menunggu izin: sampai 21 kredit (3 sisa izin lama + 18 baru).
- Pemilik: ya, sampai 21 kredit (batas total 255). Mulai dari uji 360p.
- Uji 360p 10-kayuh (3 kredit): pelepasan sudah benar (buku berputar saat dilepas), tetapi jari penopang sempat lepas ke wajah di frame 8-24. Prompt diperbaiki jadi omni-shot-10-kayuh2, dibuat 720p (9).
- 10-kayuh2 (9 kredit, klip 10-y): pegang, ayun, lepas, buku langsung berputar: benar. Ayunan jari setelahnya terlalu kecil. Lanjutan 10-lanjut dibuat dari frame 27 klip itu sampai frame 66 klip 10-t (9 kredit, total 255).

## Potongan 21 (2026-12-26, 21 kredit; total proyek 255)
- 10-lanjut (klip 10-l): ayunan jari kecil juga, dan bukunya berputar ke arah berlawanan dengan dorongan di 10-y.
- Temuan: 10-t, 10-l, dan 10-k berputar berlawanan arah jarum jam; dorongan 10-y searah jarum jam, dan 10-y sendiri berbalik arah sekitar frame 58 karena frame akhirnya diambil dari 10-t. Solusi: pakai 10-y frame 0-41, lalu putaran stabil 10-t dan 10-l dimainkan mundur supaya searah.
- Susunan shot 10: 10-y 0-41, 10-t 75-60, 10-l 71-21, 10-t 91-52. Sambungan di frame 613, 629, 680. Selisih posisi kecil diluruhkan 9 frame (`luruhkan` di warna.py).
- Pelajaran: saat meminta frame akhir dari klip lain, periksa arah putar dulu. Pilih sambungan dengan membandingkan ke frame berikut yang asli, bukan hanya aliran optik.
- Dikirim ke reviewer putaran 20.
- Reviewer putaran 20: BELUM LOLOS (Wajib: sambungan 629 melompat; Sebaiknya: warna dan kepala di 613, fase buku di 680). Fisika dorongan dinilai baik. Versi itu disimpan sebagai `potongan-21a.mp4`.
- Perbaikan (0 kredit): semua kombinasi titik potong dicoba; susunan baru 10-y 0-49, 10-l 64-52, 10-t 90-54, 10-t 85-37, sambungan di 621, 634, 671. Beda warna dinding diluruhkan 24 frame. Dikirim ke reviewer putaran 21.
- Reviewer putaran 21: LOLOS tanpa temuan Wajib atau Sebaiknya. Dikirim ke pemilik.

## Potongan 22 (2026-12-27, 0 kredit)
- Masukan pemilik atas potongan 21: "arah rotasi di akhir berlawanan dengan yang di awal".
- Shot 01 disamakan dengan shot 10 (searah jarum jam dari atas): klip 10-t frame 101-55 dimainkan mundur, lalu buku melambat selama 7 frame dan berhenti sebelum miring dan jatuh. Selama perlambatan hanya bukunya yang diganti; kepala, tangan, dan ruangan memakai gerak asli 01-t. Sambungan di frame 47 dan 54.
- Suara dan waktu tidak berubah; mulai frame 84 sama dengan potongan 21.
- Pelajaran: satu properti yang berputar harus searah di semua adegan. Periksa arah antaradegan, bukan hanya di dalam satu adegan.
- Dikirim ke reviewer putaran 22.
- Reviewer putaran 22: BELUM LOLOS (arah putar sudah benar; Wajib: sisa ujung jari di bawah buku frame 48-53 dan lompatan di 46-47; Sebaiknya: garis tipis dekat hidung di 54). Versi itu disimpan sebagai `potongan-22a.mp4`.
- Perbaikan (0 kredit), di `edit/awal.py`: sisa jari diganti dinding bersih; bingkai, rak, dan map dikunci ke latar yang sama sejak frame 0; detail wajah berganti bertahap; garis tipis dan bekas buku di tepi wajah dibersihkan; ujung kiri buku digeser pelan ke posisi berikutnya. Dikirim ke reviewer putaran 23.
- Reviewer putaran 23: LOLOS tanpa temuan Wajib atau Sebaiknya. Dikirim ke pemilik.

## Final (2026-12-27)
- Pemilik: "Ya, final" atas potongan 22. Disalin ke `final/tadi-sudah-tertarik-720p.mp4` dan diunggah ke Google Drive `video-ads/tadi-sudah-tertarik/`. Total 255 kredit.

## Masukan pemilik setelah final (2026-12-27)
- "karena berbeda putaran di opening, maka jatuhnya buku menjadi tidak natural." Klip jatuh 01-t memang dibuat untuk putaran sebaliknya; setelah putarannya dibalik, buku berhenti lalu jatuh ke arah lain. Tidak bisa dibetulkan lewat edit.
- Kalimat penutup jadi satu: "Berapa banyak calon klien yang pergi karena website Anda kurang meyakinkan?" (24,05-27,9 dtk), sudah dipasang di `edit/teks.mjs`.
- Menunggu izin: sampai 24 kredit. Dua uji 360p (3+3): A jatuh baru yang searah putaran akhir; B dorongan akhir ke arah sebaliknya dengan pembuka potongan 21. Yang lebih alami dibuat 720p (9), cadangan satu ulangan (9).
- Pemilik: ya, sampai 24 kredit (batas total 279).
- Uji 360p A (01-jatuh-searah, 3) dan B (10-kayuh-balik, 3): keduanya mengabaikan arah di prompt. A tetap berlawanan arah jarum jam dan wajahnya terlalu kaget; B tetap searah jarum jam. Total 261.
- Cara baru: gambar awal dan akhir dicerminkan mendatar, dibuat dengan arah bawaan Omni, lalu klipnya dicerminkan balik (01-jatuh-cermin).
- 01-c (720p, 3 dtk, 9 kredit): berhasil, buku jatuh sambil berputar searah adegan akhir. Total 270, sisa izin 9.
- Potongan 23: adegan 1 = 10-t dimainkan mundur (47 frame, tiga frame terakhir hanya bukunya) lalu 01-c mulai frame 27, jatuhnya dipercepat dua kali. Notifikasi 1,58 dtk, buku rebah 2,88 dtk. Frame 84-570 sama persis dengan potongan 22.
- Potongan 23: reviewer putaran 24 LULUS tanpa temuan wajib. Menunggu persetujuan pemilik.
- Pemilik: "Ya, final" untuk potongan 23. Disalin ke `final/`. Total 270 kredit.
