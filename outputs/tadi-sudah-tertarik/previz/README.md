# Previz three.js — Website bikin kesempatan melayang

## Versi aktif: V3

Draft animatic **30 detik, 16:9, 24 fps; 960×540**. Mulai dari storyboard FurniSolusi yang existing, tidak menggunakan gambar storyboard lama. V3 mengikuti revisi penulis 26 Des 2026: calon klien mulai membalas “Menarik,”, lalu mengecek bisnis di Google sebelum mengirim. Ia kecewa setelah membuka website, membuang draft dan melaporkan email sebagai spam melalui ikon Gmail, lalu kembali memutar buku. Email baru menawarkan 20 set workstation ready stock dan gratis kirim/pasang minggu ini; CTA hanya balas email, tanpa link. Ini bukan revisi video `menarik-koma` yang sudah final. Detail: [storyboard V3](storyboard-v3.md), timing [shots.json](shots.json).

- Satu set kantor 3D dengan skala meter, meja, laptop, buku, pulpen, mug, manekin biru, dan sumber cahaya dari jendela.
- Website menggunakan screenshot yang dirender dari `../furnisolusi-homepage/index.html` yang existing. Tampilan Gmail (termasuk inbox, reply dan aksi mark as spam) dan hasil pencarian Google fiktif dirender sebagai texture laptop; tidak membuka Google, akses inbox, mengirim, menghapus atau melaporkan email sungguhan.
- Pembuka dan penutup menggunakan setup kamera sama, dengan perubahan fokus tokoh: buku → email → draft → Google → website → email ditandai sebagai spam → buku.
- Audio sangat sederhana: placeholder room tone, buku jatuh, notifikasi, ketukan dan scroll. Tidak ada musik atau dialog. Ganti dengan rekaman Foley pada final cut.
- Versi V1 (delapan shot) tersimpan di commit `67d4ce7` serta MP4 sebelumnya. V2 (draft dan hapus email, commit `9a0451b`) juga tetap tersimpan. V3 tidak menimpa MP4 V1/V2 atau storyboard/website lama.

## Cara menjalankan

Python 3, Pillow, NumPy, Playwright, Chromium dengan WebGL (SwiftShader didukung), ffmpeg, node/npm.

```sh
npm ci
python render.py --test --chromium /path/to/chromium
python render.py --chromium /path/to/chromium
python temp_audio.py
ffmpeg -i render/animatic-v3-silent.mp4 -i render/temp-foley-v2.wav -c:v copy -c:a aac -b:a 128k -shortest -movflags +faststart render/furnisolusi-animatic-v3.mp4
```

`render.py` menjalankan server lokal untuk screenshot website dan render frame secara deterministik. Dengan `--test`, hasil hanya frame uji di `render/`; tanpa flag render 720 frame. Untuk memainkan three.js secara interaktif setelah screenshot dibuat: dari folder `outputs/tadi-sudah-tertarik` jalankan `python -m http.server 8020`, lalu buka `http://localhost:8020/previz/`. Apabila ingin melihat animatic tanpa closing, `window.seek(t, false)` dapat dipakai.

File MP4, screenshot website hasil render, dan audio sementara tidak di-commit. Storyboard asli tidak diubah. Review animatic dulu sebelum memilih karakter/lokasi dan mengeluarkan kredit produksi. Tidak ada panggilan API video berbayar pada tahap ini.

V3: opsi `--start-frame 82 --end-frame 572 --output v3-middle.mp4` menghasilkan segmen screen yang direvisi, tanpa mengulang adegan pembuka/penutup. Jika memakai render penuh, perintah default menghasilkan semua frame V3.
