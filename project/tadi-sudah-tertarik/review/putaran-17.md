# Review Putaran 17: Tadi Sudah Tertarik (`potongan-19.mp4`)

- **Video yang dinilai:** `edit/potongan-19.mp4` (30,0 dtk, 720 frame, 24 fps, AAC stereo).
- **Pembanding:** `edit/potongan-18.mp4` dan temuan `Sebaiknya` di `review/putaran-16.md`.
- **Cakupan:** pemeriksaan fokus pada **Shot 10 baru (`f571–719`)**, terutama ayunan jari penopang, sambungan `f642–643`, buku, tangan, wajah vs `refs/acuan/wajah.jpg`, sentakan di bawah teks/logo pasca-inversi zoom smoothstep `(610, 300)`, serta cek cepat kesamaan `f0–570` dan audio terhadap `potongan-18`.

---

## Ringkasan cepat

Temuan `Sebaiknya` dari putaran 16 **selesai sempurna**. Kini sangat jelas pada kecepatan normal bahwa **tangan kiri hanya mendorong pelan untuk memberi momentum awal**, lalu **jari penopang kanan benar-benar mengayun melingkar 3–4 siklus (`f604–f634`) untuk mempercepat putaran buku** sebelum tenang kembali. Sambungan di **`f642–643`** nyaris tak terlihat baik secara angka maupun visual, dan seluruh area di bawah teks serta logo **`f660–719` bersih dari sentakan (`0` lonjakan `>1,2 px`)**.

---

## Hasil per poin penilaian

### 1. Syarat pemilik (sumber kecepatan putar dari ayunan jari penopang)
- **Jelas pada kecepatan normal:** **Ya.**
  - `f571–f596` (`23,79–24,83 dtk`): tangan kiri mendorong ringan tepi kanan buku lalu langsung turun rapi ke meja (`f598–f604`).
  - `f604–f634` (`25,17–26,42 dtk`, `s10_swing.jpg`): telunjuk kanan dan pergelangan tangan **mengayun melingkar bolak-balik** seirama dengan percepatan putaran buku (`f608` lambat → `f614` sedang → `f620–f624` cepat):
    - `f604 → f608`: kanan-bawah (`cum dx: -4,2 → +2,1 px`, `dy: 0 → +5,9 px`)
    - `f610 → f612`: kiri-atas (`step -6,0, -6,0 px` → `cum -21,9, -17,1 px`)
    - `f614 → f616`: kanan-bawah (`cum -5,9, -4,2 px`)
    - `f618 → f620`: kiri-atas (`cum -25,7, -23,9 px`)
    - `f622 → f624`: kanan (`cum -6,7, -13,0 px`)
    - `f626 → f628`: kiri-atas (`cum -27,0, -29,3 px`)
    - `f630 → f634`: kembali ke tengah (`cum +0,1, -16,7 px`)

### 2. Kealamian ayunan
- **Alami, tidak berlebihan.** Amplitudo `~10–13 px` selama 3–4 siklus lalu tenang kembali di `f634–f642` begitu putaran stabil terasa pas seperti gerakan nyata orang menyeimbangkan dan memutar buku di jari.

### 3. Sambungan sekitar `f635–f650` (`f642–643`)
- **Diff unzoomed:**
  - `f641` (`26,71 dtk`): `buku 8,96`, `tangan 5,31`, `kepala 3,14`, `badan 1,17`
  - **`f642` (`26,75 dtk`)**: `buku 6,87`, `tangan 3,80`, `kepala 2,82`, `badan 0,91`
  - **`f643` (`26,79 dtk`)**: `buku 7,76`, `tangan 6,22`, `kepala 3,43`, `badan 2,02`
  - Frame normal di sekitarnya (`f645 buku 11,63`, `f646 tangan 12,41`, `f636 kepala 4,04`, `f650 badan 2,27`) justru lebih tinggi.
- **Lonjakan `>1,2 px` di `f635–650`:** `dinding = 0`, `kepala = 0`, `badan = 0`, `leher_bahu = 0`.
- **Arah & kecepatan putar (`s10_rot_seam.jpg`):** konsisten 100% — `f641` (`WHITE` kiri, `BLUE` kanan) → `f643` (`WHITE` kiri, `BLUE` kanan) → `f645` (`WHITE` penuh) → `f649` (`BLUE` penuh). Tidak ada lompatan buku, tangan, kepala, maupun badan.

### 4. Buku & jarak terhadap wajah
- **Konsisten:** tipis, biru-abu, tepi krem tetap sama dari `f571` sampai `f719`.
- **Wajah:** tidak menembus wajah; seperti `potongan-18`, tepi kiri buku melintas di ruang foreground agak mepet di depan ujung hidung pada `f629–f655` (`s10_rot_seam.jpg`).

### 5. Anatomi tangan & wajah vs `refs/acuan/wajah.jpg`
- **Tangan:** jumlah jari dan bentuk tangan kiri maupun kanan benar selama dorongan dan seluruh ayunan (`s10_swing.jpg`, `s10_seam_635_650.jpg`). Telunjuk kanan tetap menempel di tengah bawah buku.
- **Wajah (`s10_faces.jpg`):** `f575`, `f615`, `f642`, `f643`, dan `f690` sangat cocok dengan `refs/acuan/wajah.jpg`. Ekspresi datar fokus konsisten.

### 6. Sentakan di bawah teks & logo (`f660–f719`, pasca-inversi zoom)

| Wilayah | `max_err` (seluruh Shot 10) | Lonjakan `>1,2 px` di `f660–719` |
|---|---|---|
| `dinding` | **`0,07 px`** (`f643`) | **`0`** |
| `kepala` | `1,92 px` (`f604`, saat ayunan) | **`0`** |
| `badan` | `1,22 px` (`f602`, saat ayunan) | **`0`** |
| `leher_bahu` | `1,25 px` (`f621`, saat ayunan) | **`0`** |
| `lengan` | `3,79 px` (`f633`, ayunan asli) | **`0`** |

- Teks kalimat 1 (`24,1–26,0 dtk`), kalimat 2 (`26,2–27,8 dtk`), dan logo `IMAJINER` (`28,0–30,0 dtk`) tajam, kontras kuat, tanpa tumpang tindih.
- **Kesamaan `f0–570` & audio vs `potongan-18`:** audio `0–23,7 dtk` **identik byte-per-byte**; sampel video (`f20, 60, 115, 220, 350, 480, 560`) selisih tipis `MAE 0,78–1,35` (kompresi/seeking; isi tidak berubah).

---

## Daftar temuan

| # | Frame & waktu | Tingkat | Catatan |
|---|---|---|---|
| 1 | `f629–f655` (`26,21–27,29 dtk`) | **Boleh** | Tepi kiri buku melintas foreground agak mepet di depan ujung hidung (tidak menembus wajah; sama seperti `potongan-18`). |
| 2 | `f639` (`26,62 dtk`) | **Boleh** | Sedikit blur/lengkungan sangat tipis pada sisi buku tepat saat cepat berputar; hanya terlihat saat dibekukan (`s10_seam_635_650.jpg`). |

Tidak ada temuan tingkat **Wajib** maupun **Sebaiknya**.

---

## Putusan

**LOLOS.**

`potongan-19.mp4` memenuhi seluruh permintaan pemilik secara tuntas: ayunan jari penopang di awal Shot 10 (`f604–f634`) kini jelas terbaca alami sebagai sumber percepatan putaran buku sesudah dorongan ringan tangan kiri, sambungan `f642–643` nyaris tak terlihat, wajah tetap sangat cocok dengan `refs/acuan/wajah.jpg`, jumlah jari bersih, dan seluruh area di bawah teks serta logo **`f660–719` bersih `0` lonjakan `>1,2 px`**. Cukup dengarkan audio sekali lagi dengan telinga manusia sebelum rilis akhir.
