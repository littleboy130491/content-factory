# Review Putaran 15: Tadi Sudah Tertarik (`potongan-17.mp4`)

- **Video yang dinilai:** `edit/potongan-17.mp4` (30,0 dtk, 720 frame, 24 fps, AAC stereo).
- **Pembanding:** `edit/potongan-16.mp4` dan temuan di `review/putaran-14.md`.
- **Metode:** pemutaran segmen `25,5–30,0 dtk`, inversi transformasi zoom (`x = (x'-640)/z + 622`, `y = (y'-330)/z + 283`, `z = 1,27 + 0,06*(frame-629)/91`) pada `f629–f719` lalu diukur dengan pelacak blok SAD sub-piksel yang sama, uji ketajaman/warna wide vs close, cek tumpang tindih teks `f623–f635`, inspeksi visual `p17_cut_overview.jpg` & `p17_cut_detail.jpg`, serta cek kesamaan video/audio `0–574` vs `potongan-16`.

---

## Ringkasan cepat

Mengubah **`f629` (`26,21 dtk`)** menjadi **pergantian bidikan (*cut-in* `1,27×`)** yang bersamaan dengan pergantian kalimat, diikuti **maju pelan `1,27× → 1,33×`**, menyelesaikan masalah putaran 14 dengan sangat rapi. Lompatan tangan kiri tidak lagi terasa janggal, gerak maju pelan menghilangkan kesan "foto diam" di bawah logo `IMAJINER`, seluruh wilayah di zona logo (`f655–f719`) bersih dari sentakan (`0` lonjakan `>0,9 px`), serta teks dan logo terbaca sangat tegas.

Tidak ada temuan **Wajib** maupun **Sebaiknya** yang menghalangi kirim.

---

## Hasil per poin penilaian

### 1. Pergantian bidikan di `f629` (`26,21 dtk`)
- **Wajar / bukan lompatan:** `full_MAE` tepat di `f629` = **`24,45`** sesuai pergantian bidikan yang disengaja. Secara editorial terbaca alami sebagai *cut-in* untuk menegaskan kalimat kedua.
- **Arah putar, tangan kiri, & arah pandang:** putaran buku tetap konsisten searah, tatapan tokoh tetap terkunci ke buku (`f628 → f629 → f630`), dan posisi tangan kiri yang sudah turun ke meja tidak lagi terasa melompat karena tertutup perubahan skala `1,27×`.
- **Pergantian kalimat:** bersih tanpa tumpang tindih — kalimat 1 habis di `f626`, jeda kosong bersih `f626–f631`, kalimat 2 masuk di `f632` (`26,33 dtk`) dan penuh di `f635` (`26,46 dtk`).

### 2. Kemulusan maju pelan & sisa sentakan `f630–f719` (pasca-inversi zoom)

| Wilayah (`f630–f719`) | `max_err` | Lonjakan `>0,9 px` |
|---|---|---|
| `dinding` | **`0,65 px`** (`f632`) | Tidak ada (`0`). |
| `leher_bahu` | **`0,74 px`** (`f649`) | Tidak ada (`0`). |
| `badan` | **`0,93 px`** (`f632`) | `f632 (0,93)` saja. |
| `kepala` | **`1,29 px`** (`f632`) | `f632 (1,29)` saja (jauh di bawah `p14 6,37 px`). |
| `lengan_bersih` | **`1,77 px`** (`f631`) | `f631 (1,77)` saja. |
| `jari_bawah` | **`4,52 px`** (`f642`) | Terjadi hanya di `f630–f654` (`f632: 2,34; f638: 2,41; f641: 2,24; f642: 4,52; f652: 2,03`). **`f655–f719` (zona logo): `0` lonjakan.** |
| `logo_raw` (`f680–f719`) | **`max_shift = 0,12 px`** | Stabil dan tajam. |

- Pada `p17_cut_detail.jpg`, gerak di `f641–f642` adalah gerak halus alami jari/buku saat menyesuaikan sebelum masuk ke bagian logo, bukan sentakan periodik 7-frame.
- `zoom_bg_MAE`: `min = 0,65`, `max = 2,75` (`f632`, masih di zona klip sebelum `f648`), rata-rata `1,03` — maju pelan terasa mulus di kecepatan normal.

### 3. Ketajaman & warna bidikan dekat vs lebar
- **Ketajaman (diukur pada bidang sama pasca-inversi zoom):** `WIDE f627–628 = 19,85–19,86` → `CLOSE f630/680/718 = 24,34–24,43`. Tidak tampak lembek maupun terlalu tajam berlebihan di kecepatan normal.
- **Warna:** `f628` (`face_RGB 103,1; 83,7; 60,9`, `wall_RGB 101,6; 78,5; 26,6`) vs `f630` (`face_RGB 103,8; 82,6; 61,9`, `wall_RGB 105,6; 80,2; 25,9`) nyaris identik. Di `f680/f718`, kulit sedikit lebih hangat (`B: 61,9 → 53,8`) dan dinding sedikit lebih terang (`112,1; 85,2; 27,6`) — sangat halus dan tidak terlihat melompat.

### 4. Kesan "foto diam" di bawah logo
- **Teratasi.** Gerak maju pelan `1,27× → 1,33×` sepanjang `f629–f719` (`3,75 dtk`) menjaga frame tetap hidup dan sinematik di bawah logo `IMAJINER` (`28,0–30,0 dtk`).

### 5. Keterbacaan teks dan logo
- **`Segera konsultasikan dengan ahlinya.`** (`26,33–27,67 dtk`) dan **`IMAJINER`** (`28,0–30,0 dtk`) sama-sama tajam, berkontras kuat, dan mudah terbaca di atas gradasi gelap bawah yang menutup kaus navy gelap dan meja.

### 6. Kesamaan `0–574` & audio terhadap `potongan-16`
- **Audio `0–23,8 dtk`:** identik byte-per-byte.
- **Video `0–574`:** dicek tepat di `f555` (`chk17` vs `chk16`), tidak ada frame berselisih `>0,2`.

---

## Daftar temuan

| # | Frame & waktu | Tingkat | Catatan |
|---|---|---|---|
| 1 | `f631–f642` (`26,29–26,75 dtk`) | **Boleh** | Sisa gerak transisi kecil di sebelum zona logo (`jari_bawah 4,52 px@f642`, `kepala 1,29 px@f632`, `lengan_bersih 1,77 px@f631`, `zoom_bg_MAE 2,75@f632`). Tidak terasa sebagai sentakan pada kecepatan normal; `f655–f719` bersih total. |
| 2 | `f680–f718` (`28,33–29,92 dtk`) | **Boleh** | Pergeseran hangat sangat halus pada warna kulit (`B: 61,9 → 53,8`) dan dinding (`+6,5/+5,0`) dibanding awal bidikan dekat `f630`. |
| 3 | `f660–f719` | **Boleh** | Laju putar buku tetap `~3,4 putaran/dtk` di `24 fps` (bukan cacat baru dari `p17`; sudah jauh lebih enak dilihat tanpa sentakan 7-frame). |

Tidak ada temuan tingkat **Wajib** maupun **Sebaiknya**.

---

## Putusan

**LOLOS.**

Temuan wajib putaran 14 di `f629` sudah tuntas melalui *cut-in* `1,27×` yang terasa alami, maju pelan `1,27× → 1,33×` mulus dan menghilangkan kesan foto diam di bawah logo `IMAJINER`, zona logo (`f655–f719`) bebas sentakan (`0` lonjakan `>0,9 px`), ketajaman/warna serasi, serta teks dan logo terbaca sangat baik. Sebelum ekspor akhir, cukup pastikan rasa musik dan efek suara sekali lagi dengan telinga manusia.
