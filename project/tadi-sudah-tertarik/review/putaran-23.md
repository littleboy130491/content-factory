# Review Putaran 23: Tadi Sudah Tertarik (`potongan-22.mp4` versi baru)

- **Video yang dinilai:** `edit/potongan-22.mp4` (30,0 dtk, 720 frame, 24 fps, 1280×720).
- **Pembanding:** `edit/potongan-22a.mp4` (versi putaran 22) serta temuan **Wajib #1**, **Wajib #2**, dan **Sebaiknya #3** dari `review/putaran-22.md`.
- **Cakupan:** hanya `f0–56` dan area yang berubah. Frame `84+` terverifikasi identik dengan `potongan-22a.mp4` (`diff = 0,00` pada `f84, 120, 300, 600, 710`).
- **Cara cek:** ditonton langsung dengan audio (`read_file` `0–3,5 dtk` 6 fps), zoom 4× bawah buku & ujung jari `f47–55` (`r23_fin_zoom_47_55.jpg`), zoom 2,5× pipi/hidung/tepi buku `f44–56` (`r23_cheek_zoom_44_56.jpg`), heatmap `diff×4` dan garis acuan di `f46→47` & `f53→54` (`r23_seam_pairs_47_54.jpg`), uji batas topeng `P22 − P22a ×6` pada `f0, 20, 46, 47, 50, 54` (`r23_mask_check.jpg`), serta `phaseCorrelate` & region MAD `f42–57`.

---

## Ringkasan cepat

Seluruh temuan putaran 22 (**Wajib #1** sisa ujung jari di `f48–53`, **Wajib #2** lompatan `f46→47`, dan **Sebaiknya #3** garis tipis dekat hidung `f54–55` serta pergeseran `f53→54`) **sudah tuntas**. Tidak ada efek samping yang merusak di tepi wajah maupun batas topeng pada dinding, bingkai, rak, map, dan meja. Pada kecepatan normal `0–3,5 dtk`, putaran (searah **`kanan → kiri`** dengan Shot 10), perlambatan akibat notifikasi, dan jatuhnya buku terasa alami. **Putusan: `LOLOS`.**

---

## Hasil per poin penilaian

### 1. Wajib #1 — Sisa ujung jari di bawah buku (`f48–53`)
- **Tuntas bersih (`r23_fin_zoom_47_55.jpg`, zoom 4×):** potongan segitiga berwarna kulit yang sebelumnya menggantung di sebelah kanan jari telunjuk asli pada `f48–53` **hilang sepenuhnya**. Seluruh frame `f48–53` hanya memperlihatkan dinding kuning bersih dan satu jari telunjuk utuh.

### 2. Wajib #2 — Lompatan di `f46→47` (`1,92–1,96 dtk`)
- **Tuntas (`r23_seam_pairs_47_54.jpg` baris 1):**
  - `fram` (bingkai dinding): turun **`3,21 → 1,05`** (`phaseCorrelate (-0,01, +0,01) px`).
  - `head`: turun **`5,51 → 3,47`** (`phaseCorrelate (-0,03, -0,23) px`).
  - `eyes`: turun **`4,82 → 1,97`** (tidak lagi berkedut di mata).
  - `cheek dy`: turun **`-1,65 → -0,74 px`**.
  - `wall`: `1,40`, beda warna sangat tipis `dBGR=(-1,1, -0,9, -0,9)` (~`1/255`, tak terlihat di kecepatan normal).
  - Latar atas, bingkai, rak, dan map terkunci rapi sejak `f0`.

### 3. Sebaiknya #3 — Garis tipis dekat hidung (`f54–55`) & pergeseran `f53→54`
- **Tuntas (`r23_cheek_zoom_44_56.jpg`, zoom 2,5×):**
  - Garis putih tipis yang sebelumnya mencuat di atas tepi kiri buku dekat pipi/hidung pada `f54` **hilang total**; `f54` dan `f55` bersih dan tajam.
  - `book diff` turun **`7,52 → 6,54`**, `head diff` turun **`6,91 → 5,22`**, `fram` turun **`1,39 → 1,00`**, dan `wall dBGR` menjadi **`(+0,1, 0,0, -0,1)`** (nyaris nol).

### 4. Efek samping (`r23_mask_check.jpg`, `r23_cheek_zoom_44_56.jpg`)
- **Tepi wajah (`f47–55`):** utuh dan rapi di semua frame; tidak ada halo, tepi pipi tergerus, atau hidung ganda.
- **Batas topeng (`f0–46`):** tidak ada garis sambungan topeng yang terlihat di dinding, bingkai, rak, map, maupun meja (`f0, f20, f46` menyatu mulus).
- **Benda asing baru:** tidak ditemukan.

### 5. Tontonan kecepatan normal (`0–3,5 dtk`)
- Putaran awal (`0–1,9 dtk`) tajam, lancar, dan searah dengan Shot 10 (**`kanan → kiri`**).
- Saat notifikasi berbunyi (`~1,70 dtk`), perlambatan buku (`f49–53`) dan perpindahan tatapan ke laptop terasa alami sampai buku miring dan jatuh pas dengan bunyi benturan di meja (`~2,83 dtk`).
- Tidak ada lagi bagian yang terasa seperti artefak AI atau sambungan edit.

---

## Daftar temuan

| # | Frame & waktu | Shot | Catatan | Tingkat |
|---|---|---|---|---|
| 1 | `f46→47` (`1,96 dtk`) | 1 | Beda warna dinding sangat tipis `dBGR=(-1,1, -0,9, -0,9)` (~`1/255`) dan sisa blur gerak ujung kiri buku 1 frame di `f47`; tidak terlihat pada kecepatan normal. | **Boleh** |
| 2 | `f56→57` (`2,38 dtk`) | 1 | Pergeseran terang sangat kecil (`wall=1,50`, `dBGR=(+1,3, +0,6, +0,6)`) saat keluar dari latar terkunci ke klip jatuh asli; tertutup oleh gerak jatuh cepat buku. | **Boleh** |

Tidak ada temuan tingkat **Wajib** maupun **Sebaiknya**.

## Yang tidak bisa dinilai penuh
- Frame `84–719` dan audio tidak direview ulang karena terverifikasi sama dengan `potongan-22a.mp4` (`potongan-21.mp4`).

---

## Putusan

**LOLOS.**

Seluruh temuan putaran 22 telah dibereskan dengan bersih tanpa efek samping baru: sisa ujung jari di `f48–53` hilang, lompatan `f46→47` jauh menurun dan latar terkunci rapi, garis tipis dekat hidung `f54–55` bersih, tepi wajah dan batas topeng mulus, serta arah putar awal dan akhir kini sama (**`kanan → kiri`**). Video siap dikirim ke pemilik.
