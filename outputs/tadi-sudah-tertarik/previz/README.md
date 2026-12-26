# Previz three.js — Website bikin kesempatan melayang

Draft animatic 30 detik, 16:9, 24 fps; 960×540. Sumber cerita: `../storyboard.md` dan board Notion **Website bikin kesempatan melayang**. Delapan shot mempertahankan timing storyboard (0–6, 6–8, 8–10, 10–14,5, 14,5–16, 16–20,5, 20,5–23,5, 23,5–30). Closing mengikuti timing Notion (24,5/26/28 detik). Bukan hasil visual final; manekin dan ruangan sengaja sederhana untuk mengunci posisi, lensa, ritme, dan arah pandang.

- Tidak mengambil atau menggunakan gambar storyboard existing.
- Satu set kantor 3D dengan skala meter, meja, laptop, buku, pulpen, mug, manekin biru, dan sumber cahaya dari jendela.
- Website menggunakan screenshot yang dirender dari `../furnisolusi-homepage/index.html` yang existing. Email/inbox fiktif dirender ke texture laptop oleh kode; tidak menghubungi server/email sungguhan.
- Pembuka dan penutup menggunakan setup kamera sama, dengan perubahan fokus tokoh: buku → email → website → buku. Lima setup: A (medium), B (medium dekat), C (close-up), D (over-the-shoulder), F (insert layar).
- Audio sangat sederhana: placeholder room tone, buku jatuh, notifikasi, ketukan dan scroll. Tidak ada musik atau dialog. Ganti dengan rekaman Foley pada final cut.

## Cara menjalankan

Python 3, Pillow, NumPy, Playwright, Chromium dengan WebGL (SwiftShader didukung), ffmpeg, node/npm.

```sh
npm ci
python render.py --test --chromium /path/to/chromium
python render.py --chromium /path/to/chromium
python temp_audio.py
ffmpeg -i render/animatic-silent.mp4 -i render/temp-foley.wav -c:v copy -c:a aac -b:a 128k -shortest -movflags +faststart render/furnisolusi-animatic-v1.mp4
```

`render.py` menjalankan server lokal untuk screenshot website dan render frame secara deterministik. Dengan `--test`, hasil hanya frame uji di `render/`; tanpa flag render 720 frame. Untuk memainkan tiga.js secara interaktif setelah screenshot dibuat: dari folder `outputs/tadi-sudah-tertarik` jalankan `python -m http.server 8020`, lalu buka `http://localhost:8020/previz/`. Apabila ingin melihat animatic tanpa closing, `window.seek(t, false)` dapat dipakai.

File MP4, screenshot website hasil render, dan audio sementara tidak di-commit. Storyboard asli tidak diubah. Review animatic dulu sebelum memilih karakter/lokasi dan mengeluarkan kredit produksi. Tidak ada panggilan API video berbayar pada tahap ini.
