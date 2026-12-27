# 11 — Alur previz three.js ke Google Flow (Omni)

Alur utama untuk video live-action baru sejak Des 2026. Menggantikan jalur Kling, MiniMax, dan Comfy di `02` dan `03`, kecuali penulis meminta jalur itu. Prinsip QA di `05` tetap berlaku.

**Tujuan:** terlihat seperti direkam kru profesional di lokasi nyata, dengan orang, ruangan, dan cahaya yang sama dari awal sampai akhir.

**Status:** sudah dipakai sampai final sekali, di `project/menarik-koma` (26 Des 2026). Lihat [pelajaran produksi pertama](#pelajaran-produksi-pertama).

## Pembagian tugas

| Yang dikunci | Alat |
|---|---|
| Posisi, ukuran, lensa, gerak kamera, durasi, urutan | Previz three.js |
| Wajah, baju, lokasi, bahan, cahaya | Gambar referensi dan keyframe (Nano Banana di Flow) |
| Gerak hidup: napas, kain, ekspresi, fisika | Omni |
| Teks, layar, warna akhir, grain, suara, ritme final | Edit |

Kalau sesuatu bisa dikunci di tahap yang lebih murah, jangan serahkan ke Omni.

## Tahap dan gerbang

Setiap gerbang butuh "oke" dari penulis.

### 1. Cerita
Brief → satu kalimat ide → shot list `shots.json` ([contoh](../templates/shots.example.json)). Pakai aturan di [10](10-bahasa-visual-live-action.md).
**Gerbang:** cerita terbaca hanya dari kolom aksi.

### 2. Previz three.js
Satu ruangan 3D untuk satu lokasi, dipakai oleh semua shot.

- Skala nyata: 1 unit = 1 meter. Tinggi orang, meja, dan pintu masuk akal.
- Kamera ditulis seperti di lapangan: lensa full-frame (24, 35, 50, 85 mm), tinggi kamera, jarak, titik fokus.
- Manekin abu-abu dengan warna berbeda per tokoh. Arah hidung dan tangan harus terbaca.
- Properti penting saja, sebagai bentuk sederhana dengan ukuran benar.
- Satu arah cahaya utama, sesuai jendela atau lampu di ruangan itu.
- Animasi dihitung dari waktu (`seek(t)`), 24 fps, supaya setiap render sama persis.
- Kamera tetap di satu sisi garis antar tokoh, supaya arah pandang tidak terbalik.
- Easing punya bobot: mulai pelan, berhenti pelan. Handheld memakai noise kecil frekuensi rendah.

Output:
- `previz/animatic.mp4`: seluruh cerita, dengan audio sementara
- `previz/shot-NN.mp4`: per shot, **maksimal 3 detik**, tanpa teks
- `previz/shot-NN-first.png` dan `shot-NN-last.png`

**Gerbang:** animatic ditonton sekali tanpa penjelasan, dan ceritanya sampai. Ritme dikunci di sini.

### 3. Paket konsistensi
Dibuat sekali, dipakai di semua shot. Simpan di `refs/`.

- **Tokoh:** wajah depan, tiga perempat, dan seluruh badan dengan baju final. Cahaya netral. Dua opsi untuk dipilih penulis.
- **Lokasi:** satu wide master yang mengikuti previz, lalu sudut lain yang dibuat dari master itu.
- **Properti utama:** satu gambar bersih per benda.
- **Kartu look:** satu paragraf kamera, cahaya, dan warna. Disalin **kata per kata** ke setiap prompt.
- **Kartu tokoh:** satu paragraf per tokoh. Aturannya sama.

**Gerbang:** wajah, lokasi, dan look disetujui.

### 4. Keyframe
Untuk setiap **setup** kamera, buat frame pertama dari: `shot-NN-first.png` (komposisi) + referensi tokoh + master lokasi. Shot lain dari setup yang sama berangkat dari keyframe yang sudah lolos itu.

Jajarkan semua keyframe dalam satu sheet. Kalau ada satu yang terasa dari film lain, perbaiki sekarang.
**Gerbang:** sheet keyframe disetujui.

### 5. Gerak dengan Omni

| Jenis shot | Input |
|---|---|
| Kamera diam, aksi kecil | Keyframe sebagai frame pertama + prompt gerak |
| Kamera bergerak atau blocking penting | Previz per shot sebagai video referensi + keyframe dan referensi tokoh sebagai gambar |
| Posisi akhir harus tepat | Keyframe pertama + keyframe terakhir |
| Hampir benar, satu detail salah | Edit klip itu, akhiri dengan "Keep everything else the same." |

- Draf dulu di 360p, satu hasil per shot. Resolusi lebih tinggi hanya untuk shot yang lolos.
- Generate sedikit lebih panjang dari kebutuhan, lalu potong bagian terbaiknya. Klip terpendek 3 detik, jadi shot 1 detik diambil dari tengahnya.
- Setiap shot berangkat dari referensi asli, bukan dari frame terakhir klip sebelumnya. Kesalahan kecil menumpuk kalau disambung terus.
- Paling banyak 3 percobaan per shot. Setelah itu ubah rancangannya.

**Gerbang:** semua shot lolos QA, disusun di atas timing animatic.

### 6. Edit
- Susun ulang ritme memakai klip asli. Animatic adalah rencana, bukan aturan mati.
- Layar, website, dan teks dipasang di sini. Di klip, layar dibuat kosong dan menyala.
- Samakan warna semua shot, lalu beri satu lapis grain halus yang sama. Jangan pakai sharpen kuat atau penghalus wajah.
- Room tone, foley, dan musik ditambahkan terpisah. Audio bawaan Omni berbeda-beda per klip, jadi pakai hanya kalau memang bagus.

## Kenapa hasil AI terlihat licin, dan cara mencegahnya

| Penyebab | Cegah dengan |
|---|---|
| Cahaya rata dari semua arah | Satu sumber utama yang bisa ditunjuk di ruangan, sisi lain dibiarkan gelap |
| Kulit seperti lilin | Tulis pori, minyak tipis di dahi, warna kulit tidak rata, rambut lepas |
| Bahan mengilap | Sebut bahannya dan keausannya: katun kusut, cat tembok pudar, meja laminasi tergores |
| Kontras dan warna berlebihan | Rec.709 netral, hitam sedikit terangkat, saturasi biasa |
| Komposisi simetris | Tiga perempat, subjek sedikit keluar tengah, ada benda di foreground |
| Semua tajam | Satu titik fokus, latar turun alami |
| Gerak melayang | Kamera diam atau gerak dolly yang berhenti |
| Wajah terlalu sempurna | Orang biasa dengan fitur yang khas |
| Ruangan seperti showroom | Rapi tapi terpakai: kabel charger, gelas setengah penuh, tumpukan kertas |

**Tulis yang ingin dilihat.** Kata seperti "no glossy" atau "no plastic skin" tidak dipakai di prompt. Tes A/B di `video-ai-maker` (2 Des 2026) menunjukkan deskripsi kamera nyata yang positif lebih berhasil, dan dokumentasi API Omni tidak menyediakan parameter negative prompt. Karena itu `templates/prompts/negative.txt` **tidak dipakai di alur ini**.

Kata yang ikut memancing look stok: `cinematic masterpiece`, `hyperrealistic`, `8k`, `perfect`, `flawless`, `stunning`.

## Prompt
Template: [omni-live-action.txt](../templates/prompts/omni-live-action.txt). Isi prompt dalam bahasa Inggris.

1. Jelaskan peran setiap input dengan kalimat biasa.
2. Gambar sudah menjelaskan penampilan, jadi prompt menjelaskan **perubahan dalam waktu**.
3. Satu aksi utama, satu gerak kamera.
4. Sebut yang tetap diam.
5. Tulis "one continuous shot, no cuts" dan "No dialogue" kalau memang begitu.

Untuk previz, adaptasi dari contoh resmi Google tentang gambar coretan sebagai panduan gerak:
> Turn this into realistic footage, using the grey 3D video only as a guide for camera movement, positions and timing. Do not show the grey 3D models in the final video.

## QA per klip

Pakai `scripts/contact_sheet.py --frames 8`, lalu tonton pada kecepatan normal. **Satu "tidak" di bagian pertama berarti klip diulang.**

Wajib:
- [ ] Wajah, rambut, dan baju sama dengan referensi, dari frame pertama sampai terakhir
- [ ] Pintu, jendela, dan perabot ada di tempat yang sama dengan master
- [ ] Tidak ada benda yang muncul, hilang, atau berubah
- [ ] Tangan dan kontak dengan benda masuk akal
- [ ] Kulit punya tekstur di close-up, tidak seperti lilin

Rasa film:
- [ ] Arah cahaya sama dengan shot sebelum dan sesudahnya
- [ ] Gerak kamera punya awal dan akhir
- [ ] Gerak orang punya bobot, tidak seperti slow motion
- [ ] Ekspresinya kecil dan ada pemicunya
- [ ] Kalau di-pause di frame mana pun, terlihat seperti potongan rekaman

Terakhir, taruh klip di antara dua tetangganya dan tonton bertiga. Klip yang bagus sendirian bisa tetap salah di urutan.

## Batas Omni yang perlu diketahui

Dibaca 25 Des 2026 dari [dokumentasi API](https://ai.google.dev/gemini-api/docs/omni.md.txt), [bantuan Flow](https://support.google.com/flow/answer/16352836), dan [panduan prompt](https://deepmind.google/models/gemini-omni/prompt-guide/). Halaman itu membahas Omni sampai versi 1.2. Penulis memakai 1.3, jadi **cek ulang di Flow sebelum pilot**.

| Hal | Tercatat |
|---|---|
| Durasi | 3–10 dtk, sampai 15 dtk untuk pelanggan |
| Video referensi (API) | Sampai 3 video, masing-masing maks 3 dtk, untuk output 3–10 dtk |
| Gambar referensi (API) | Sampai 6 |
| Frame pertama dan terakhir | Didukung |
| Resolusi | 360p dan 720p. 1080p dan 4K lewat upscale. |
| Rasio | 16:9 dan 9:16 |
| Watermark | SynthID tak terlihat di semua hasil |
| Wajah | Upload orang terkenal tertentu ditolak |

Dicek langsung di Flow 25 Des 2026: menu video hanya berisi **Omni 1.2 Flash** dan Veo 3.1 Lite, belum ada 1.3. Omni 1.2 Flash 360p: 1 kredit per detik (3–8 detik terbaca di panel). Nano Banana 3 (2K) dan 2.1: 0 kredit. Selalu baca angka kredit di panel setelan sebelum generate.

## Hasil pilot (25 Des 2026, Omni 1.2 Flash, 360p, satu percobaan per klip)

Tiga shot dari `project/menarik-koma`, dinilai dari potongan frame. Sampelnya kecil, jadi ini petunjuk awal.

| | A: frame pembuka saja (mode Frames) | B: frame pembuka + klip previz (mode Ingredients) |
|---|---|---|
| Akting dan waktu | Cenderung berlebihan: di shot 6 ia mendongak ke atas | Lebih dekat ke storyboard dan lebih tertahan |
| Kamera | Push-in shot 17 jauh lebih besar dari rencana | Besarnya dekat dengan previz |
| Warna dan tekstur | Dekat dengan frame pembuka, tajam | Lebih redup, kehijauan, dan lebih lembut. Kemungkinan warna previz ikut terbawa. |

- **Pakai B** kalau waktu, akting, atau gerak kamera penting. **Pakai A** untuk aksi tangan sederhana.
- Samakan dulu warna klip previz dengan frame pembuka. Di draf 7 shot, warna hijaunya hilang. Hasilnya kadang masih sedikit gelap, jadi koreksi ringan saat edit tetap perlu.
- Jangan sebut jendela di luar frame: Omni memunculkan jendela atau tirai. Tulis "daylight from behind the camera" dan sebutkan bahwa tepi frame hanya dinding polos.
- Isi layar laptop ditempel saat edit. Minta layar terang kosong di frame pembuka supaya mudah dilacak.
- Flow menerima video sebagai ingredient. Klip acuan 1,5 dan 2 detik membuat tombol kirim nonaktif, klip 3 detik diterima. Tahan frame terakhir sampai **tepat 3 detik**.
- Dengan klip acuan, durasi hasil mengikuti klip itu (3 detik, 3 kredit).
- Benda yang ditahan diam di udara mudah terlihat melayang. Letakkan gelas di meja dan biarkan tangan memegang gagangnya, lalu tulis "the mug never lifts, slides or tilts".
- Harga di panel Flow: 360p 1 kredit per detik, 720p 3 kredit per detik. Tidak ada pilihan 1080p.
- Tulis arah mata relatif ke layar. "His eyes lift" terbaca sebagai mendongak.

## Pelajaran produksi pertama

Dari `project/menarik-koma`: 47 detik, 13 shot live-action, 241 kredit (21 uji, 52 draf, 42 revisi draf, 126 render 720p).

- **Render 720p dibuat ulang, bukan dibesarkan.** Gerak dan ekspresi akan sedikit berbeda dari draf, jadi sediakan cadangan dan periksa ulang semua shot. Unduhan "720p Upscaled" di Flow tidak meminta kredit, tetapi melicinkan kulit.
- **Draf 360p mengunci cerita, bukan akting.** Selesaikan cerita, arah tangan, layar, dan musik di draf sebelum render 720p.
- **Adegan mengetik: rekam dari samping setinggi meja.** Dari atas, semua ujung jari terlihat dan kesalahan kecil langsung terasa. Hindari gestur khusus seperti pintasan keyboard.
- **Perbaiki di frame pembuka.** Letak benda, pulpen, dan warna dinding lebih murah dibetulkan di sana daripada di edit.
- **Arah mata:** tulis bahwa layar ada di bawah tepi frame dan mata tetap turun. Tanpa itu tokoh menatap kamera.
- **Bunyi ketikan, klik, dan notifikasi memakai rekaman sungguhan.** Bunyi buatan kode terdengar palsu. Setiap bunyi harus punya gerakan yang cocok.
- **Musik:** jeda yang disengaja bisa terbaca sebagai suara putus. Pertahankan hanya kalau gambarnya jelas ikut berhenti. Cari titik pengulangan lagu untuk menyambung, dan jatuhkan akor penutup di logo.
- **Kenyaringan:** sekitar -16 LUFS, puncak di bawah -1 dBFS setelah AAC.
- **Ganti hanya shot yang berubah**, dan reviewer yang sama memeriksa hanya bagian itu.
- Jatah gambar Flow bisa habis walau biayanya 0 kredit. Buat semua frame pembuka sebelum hari render.

## Pelajaran produksi kedua

Dari `project/tadi-sudah-tertarik`: 30 detik, 270 kredit. Hampir semua revisi berasal dari satu aksi fisik, buku yang berputar di ujung jari.

- **Aksi fisik yang sulit: cari rekaman sungguhan dulu.** Ukur kecepatan, kemiringan, dan goyangnya, lalu beri Omni klip acuan 3 detik (mode Ingredients) bersama gambar pembuka. Buku 3D buatan kode dan prompt saja gagal berkali-kali. Pakai hanya klip berlisensi bebas pakai.
- **Tulis urutan gayanya.** Siapa memegang, siapa mendorong, kapan dilepas, dan apa yang meneruskan. Benda diam tidak bisa seimbang di satu jari.
- **Periksa arah putar di semua adegan.** Frame akhir yang diambil dari klip lain bisa membalik arah di tengah klip. Putaran yang stabil boleh dimainkan mundur supaya searah, tetapi jatuhnya harus ikut searah dengan putaran itu.
- **Omni mengabaikan arah putar di prompt.** Kalau arahnya salah, cerminkan gambar awal dan akhir secara mendatar, buat klipnya, lalu cerminkan balik hasilnya. Tulisan dan wajah kembali normal setelah dibalik.
- **Wajah selalu dicocokkan ke kartu tokoh,** bukan ke keyframe lain. Periksa awal, tengah, dan akhir klip.
- **Properti juga perlu dicek berdampingan:** model, warna, tebal, dan posisi jatuhnya harus sama di adegan berikutnya.
- **Menyambung dua klip:** coba semua titik potong terhadap frame berikut yang asli, kunci latar yang diam ke satu sumber, dan ganti hanya benda yang perlu diganti.
- **Suara:** AAC 192k sempat menimbulkan bunyi klik. Pakai 320k dan periksa puncaknya di berkas mp4.

## Pilot sebelum produksi pertama

Satu ruangan, satu tokoh, tiga shot, 360p:
1. Wide diam, tokoh duduk lalu menoleh.
2. Push-in ke wajah.
3. Insert tangan menaruh benda.

Setiap shot dibuat dengan dua cara: **A** keyframe + prompt, **B** keyframe + previz sebagai video referensi. Bandingkan kemiripan gerak, konsistensi wajah, dan tekstur kulit. Hasilnya menentukan tabel di tahap 5.

Biaya: 6 klip × 4 detik. Tarif Omni 1.2 yang tercatat di lab adalah 8 kredit untuk 8 detik di 360p, jadi kira-kira 24 kredit. Tarif 1.3 perlu dicek. Jalankan setelah penulis setuju.

## Ganti model
Shot list, previz, referensi, dan keyframe tidak bergantung pada Omni. Untuk API atau model lain, yang berubah hanya tahap 5, tabel batas, dan template prompt. Uji model baru dengan pilot yang sama supaya bisa dibandingkan.
