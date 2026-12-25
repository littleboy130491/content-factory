# Previz "menarik,"

Storyboard bergerak abu-abu untuk [storyboard.md](../storyboard.md). Satu ruangan three.js dipakai semua shot. Setiap frame dihitung dari nomor frame, jadi hasil render selalu sama.

## Hasil

| File | Isi |
|---|---|
| `animatic.mp4` | Seluruh cerita, 1280x720, 24 fps, dengan teks dan audio sementara |
| `animatic-v1.mp4` | Versi pertama, untuk pembanding |
| `clips/shot-NN.mp4` | Shot live-action saja, tanpa teks dan audio, maksimal 3 detik |
| `frames/shot-NN-first.png`, `-last.png` | Frame pertama dan terakhir tiap shot live-action, 1920x1080 |
| `frames/shot-23-clip-last.png` | Frame terakhir klip shot 23 (detik ketiga). `shot-23-last.png` adalah akhir video. |
| `sheet.jpg` | Satu frame tengah per shot |

## Render ulang

Perlu Node, `google-chrome`, dan `ffmpeg`.

```bash
npm install                        # sekali saja
node render.mjs --draft            # animatic-draft.mp4, 640x360, di bawah 1 menit
node render.mjs                    # semua hasil akhir
node render.mjs --only=03,17       # klip, frame, dan sheet untuk shot itu
```

Lokasi Chrome bisa diganti dengan `CHROME=/path/ke/chrome`. Kalau tidak ada GPU, pakai `ANGLE=swiftshader` (lebih lambat).

Untuk melihat dan menggeser waktu di browser, jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`. Pratinjau ini tanpa suara.

## Mengubah timing

1. Di `shots.json`, ubah `start` dan `duration` shot itu. `start` shot berikutnya harus sama dengan akhir shot ini.
2. Kalau total berubah, ubah juga `duration` di bagian atas dan waktu di `overlays`.
3. Aksi, ketikan, dan suara ikut bergeser karena ditulis relatif ke awal shot. Contoh: `T('03', 0.4)` berarti 0,4 detik setelah shot 3 mulai.
4. Kalau shot dipendekkan, pastikan aksinya masih selesai di dalam shot. Akting ada di blok `K`, `G`, `HL`, dan `HR` di `scene.js`. Ketikan dan klik ada di `timeline.js`.

## Mengubah kamera

Setup A sampai E ada di `setups` di `shots.json`. `lens_mm` memakai ukuran full-frame, `pos` dan `look_at` dalam meter. Mengubah setup mengubah semua shot yang memakainya.

Titik nol ada di lantai, di bawah pinggul tokoh:

- `+x` ke kiri tokoh, arah jendela
- `y` ke atas
- `+z` arah hadap tokoh

Gerak kamera ditulis per shot di `camera` (`to_pos`, `to_look_at`). `settle` adalah lama kamera diam sebelum cut, dalam detik. Semua kamera berada di sisi `+x`, supaya arah pandang tokoh tidak terbalik.

## Teks

Isi, waktu, dan posisi teks ada di `overlays`. `x` dan `y` memakai ukuran layar 1920x1080, dan `\n` memecah baris. Teks penutup ditaruh di dinding kosong sebelah kanan tokoh.

## Revisi 1

- **Setup B** turun ke 1,09 m, tepat di atas tutup laptop dan sedikit di bawah mata. Tatapannya diarahkan ke titik semu di atas tutup laptop (`upP` di `scene.js`). Kalau memakai posisi layar sebenarnya, ia terlihat menunduk. Saat syuting, beri titik pandang yang sama.
- **Shot 11** mulai lebih dekat, dan kamera berhenti 0,35 detik sebelum cut. Buku catatan disembunyikan khusus di shot ini.
- **Shot 23** dibuka saat ia sedang minum, karena teks pertama sudah muncul 0,5 detik setelah shot mulai. Momen mengambil mug tidak terlihat.
- **Ruangan** berubah di semua shot: rak pindah ke kiri belakang tokoh, gambar berbingkai dihapus, dinding belakang lebih gelap, dan ada tirai di ujung belakang jendela supaya area teks tenang.

## File lain

- `scene.js`: ruangan, manekin, akting
- `screens.js`: isi layar (setup F dan laptop di shot 11). Shot 5, 20, dan 22 memakai fungsi `reply()` yang sama, jadi framing-nya identik.
- `audio.mjs`: audio sementara, disintesis lokal

Desain website Nirmala, alamat `nirmalatataruang.id`, isi email, dan nama di testimoni masih isian sementara. Cek dulu apakah domain itu sudah dipakai pihak lain sebelum masuk ke video final.
