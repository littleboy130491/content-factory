# Review Putaran 21: Tadi Sudah Tertarik (`potongan-21.mp4` versi baru)

- **Video yang dinilai:** `edit/potongan-21.mp4` (30,0 dtk, 720 frame, 24 fps, 1280×720).
- **Pembanding:** `edit/potongan-21a.mp4` (versi putaran 20) serta temuan #1 (`Wajib` `f629`), #2 (`Sebaiknya` `f613`), dan #3 (`Sebaiknya` `f680`) dari `review/putaran-20.md`.
- **Cakupan:** hanya `f605–719` dengan fokus pada susunan putaran baru mulai `f613` serta sambungan **`621`**, **`634`**, dan **`671`** (beserta cek `f612→613` dan `f0–612` tak berubah).
- **Cara cek:** ditonton langsung (`read_file` `25,2–30,0 dtk` 5 fps), perbandingan diff `f0–612` vs `potongan-21a`, heatmap `diff×4` dan garis acuan di `613, 621, 634, 671` (`seam_pairs_diff_r21.jpg`), strip 11 frame di sekitar tiap sambungan (`seams_9f_after.jpg`), zoom 2× tangan & binder (`warp_zoom_binders.jpg`), zoom lengan di `f668–674` (`arm_668_674.jpg`), strip arah & laju putar berurutan (`spin_strips_r21.jpg`), pelacakan jari penopang, serta phase correlation pasca-inversi zoom smoothstep `(610, 300)` mulai `f571`.

---

## Ringkasan cepat

Ketiga temuan putaran 20 (**Wajib #1 `f629`**, **Sebaiknya #2 `f613`**, dan **Sebaiknya #3 `f680`**) **tuntas**. Sambungan baru **`621`, `634`, dan `671`** (serta **`613`**) jauh lebih halus dibanding `potongan-21a`: arah putar konsisten **`kanan → kiri`**, laju putar stabil (~`4–6 frame` per setengah putaran, tanpa lagi perlambatan 6 frame biru datar), ayunan jari penopang jelas dan alami, **tidak ada lengkungan/warp** pada binder, dinding, maupun wajah selama 9 frame setelah tiap sambungan, dan area di bawah teks serta logo bersih tanpa sentakan yang terlihat. **Putusan: `LOLOS`.**

---

## Hasil per poin penilaian

### 1. Sambungan `613`, `621`, `634`, dan `671` (unzoomed, dibanding frame sekitar)

| Sambungan | `full` | `book` | `hand` | `head` | `wall` | `dBGR_wall` | `phaseCorr` (`head` / `fist` / `binder`) | Status |
|---|---:|---:|---:|---:|---:|---|---|---|
| **`f612→613`** (`25,54 dtk`) | 1,15 | 5,42 | 2,99 | 2,13 | 0,96 | `(-0,1, -0,1, -0,2)` | `(+0,31,+0,33)` / `(-0,61,+0,42)` / `(+0,07,+0,05)` | **Tak terlihat** (turun jauh dari `head=7,74` di `potongan-21a`). |
| **`f620→621`** (`25,88 dtk`) | 1,81 | 5,55 | 3,78 | 2,93 | 1,58 | `(-0,8, -0,9, -0,3)` | `(+0,56,+0,42)` / `(-1,96,+5,23)`* / `(-0,02,-0,13)` | Buku & fase nyambung (`5,55` vs sekitar `4,51–6,64`), kepala & binder terkunci. Beda warna dinding sangat tipis (`<1/255`). (**Boleh**) |
| **`f633→634`** (`26,42 dtk`) | 2,09 | 5,57 | 3,32 | 4,92 | 1,53 | `(-0,3, -0,5, +0,0)` | `(+0,45,-0,23)` / `(-0,61,-0,34)` / `(+0,17,+0,27)` | Jauh lebih halus dibanding `f629` lama: buku, jari, kepalan, dan binder terkunci; `head=4,92` hanya mikro-tekstur/cahaya tanpa lompatan posisi. (**Boleh**) |
| **`f670→671`** (`27,96 dtk`) | 1,73 | 6,79 | 6,36 | 4,26 | 1,43 | `(-0,4, -0,8, -0,6)` | `(-0,08,+0,68)` / `(+2,16,+7,21)`* / `(-0,05,+0,07)` | Buku (`6,79` di tengah sekitar `4,72–9,84`) dan binder mulus; dicek langsung di `arm_668_674.jpg`, lengan bergerak searah secara halus (`~2–3 px`/frame, bukan lompatan). Beda warna sangat tipis (`<1/255`). (**Boleh**) |

*(\*Nilai `phaseCorrelate` besar pada kotak `fist` di `f621` dan `f671` dipicu kontras kulit/bayangan dan gerak tangan searah, bukan lompatan posisi. Verifikasi visual langsung di `seam_pairs_diff_r21.jpg`, `warp_zoom_binders.jpg`, dan `arm_668_674.jpg` memastikan posisi ibu jari, buku, dan lengan tetap bersambung mulus.)*

### 2. Arah & kecepatan putar (`f608–718`, `spin_strips_r21.jpg`)
- **Arah putar:** 100% konsisten **`kanan → kiri`** pada tepi depan di seluruh lima segmen strip (`f608–625`, `f626–643`, `f644–661`, `f665–682`, `f684–718`).
- **Kecepatan putar:** stabil dan hidup (**~`4–6 frame`** per setengah putaran) dari `f608` sampai `f718`. Perlambatan 6 frame tepi biru datar (`f629–634`) di `potongan-21a` **hilang total**.

### 3. Ayunan jari penopang (`f600–719`)
- **Jelas dan alami:** pelacakan sumbu X jari telunjuk kanan menunjukkan bentang **`19 px`** (`x=613..632`): `f615–619` (`616 → 630`), `f619–625` (`630 → 619`), `f625–633` (`619 → 632`), `f633–643` (`632 → 617`), lalu ayunan penyeimbang `~6–10 px` sampai `f719`. Gerak ayun berlanjut mulus melewati `f613` (`619→617`), `f621` (`629→627`), `f634` (`632→629`), dan `f671` (`624→624`).

### 4. Pemeriksaan warp / lengkungan 9 frame setelah tiap sambungan (`621–629`, `634–642`, `671–679`)
- Diperiksa pada `seams_9f_after.jpg` dan zoom 2× `warp_zoom_binders.jpg`:
  - **Binder abu-abu & dinding:** tetap lurus dan terkunci (`binder shift` di sambungan `≤0,27 px`; diff dinding pasca-sambungan `w=0,83–1,13`, binder `b=0,57–1,42`).
  - **Wajah:** tidak ada distorsi atau pelelehan di sekitar tangan maupun hidung/dagu.

### 5. Area di bawah teks & logo (`f571–718`, unzoomed)
- **Phase correlation:**
  - `dinding`: `max_e = 0,14 px` (`0` lonjakan `>1,2 px`)
  - `kepala`: `max_e = 0,82 px` (`0` lonjakan `>1,2 px`)
  - `badan`: `max_e = 0,78 px` (`0` lonjakan `>1,2 px`)
  - `bahu`: `max_e = 0,43 px` (`0` lonjakan `>1,2 px`)
  - `lengan`: `max_e = 1,29 px` (`f621=1,29`, `f666=1,27`, `f671=1,26` — nyaris di ambang `1,2 px`, terverifikasi halus di `arm_668_674.jpg`).
- **Teks & logo:** *"Website Anda malah bikin kesempatan melayang?"* (`~24,1–26,0 dtk`), *"Segera konsultasikan dengan ahlinya."* (`~26,2–27,7 dtk`), dan logo **`IMAJINER`** (`~28,1–30,0 dtk`) tajam, kontras baik, tanpa tumpang tindih.

### 6. Kesamaan `f0–612` terhadap `potongan-21a.mp4`
- `f0, 100, 300, 560, 571`: **`diff = 0,00`**; `f585–612`: `0,33–1,13` (selisih tipis peluruhan/re-encode menjelang sambungan baru `f613`).

---

## Daftar temuan

| # | Frame & waktu | Shot | Catatan | Tingkat |
|---|---|---|---|---|
| 1 | `f620→621`, `f633→634`, `f670→671` | 10 | Beda warna dinding sangat tipis (`dBGR < 1/255`) dan sisa deviasi `lengan` `1,26–1,29 px` tepat di ambang `1,2 px`; pada kecepatan normal tampak mulus. | **Boleh** |
| 2 | `f592–719` | 10 | Tepi depan buku melintas agak mepet di depan ujung hidung (tidak menembus wajah; sama seperti putaran sebelumnya). | **Boleh** |

Tidak ada temuan tingkat **Wajib** maupun **Sebaiknya**.

## Yang tidak bisa dinilai penuh
- Audio tidak diperiksa ulang karena tidak berubah dari `potongan-20` (hanya kompresi ulang); keseimbangan rasa audio akhir tetap perlu dicek dengan telinga manusia sebelum rilis.
- Frame `0–612` tidak direview ulang penuh karena terverifikasi sama dengan `potongan-21a.mp4` (bagian `0–570` sama dengan `potongan-20.mp4`).

---

## Putusan

**LOLOS.**

`potongan-21.mp4` versi baru menyelesaikan seluruh temuan putaran 20: sambungan `613, 621, 634, 671` mulus, arah putar konsisten **`kanan → kiri`**, laju putar stabil tanpa perlambatan mendadak, ayunan jari penopang jelas dan alami, tidak ada lengkungan pada binder/latar/wajah setelah tiap sambungan, serta teks dan logo terbaca bersih. Video siap dikirim ke pemilik (cukup cek akhir audio dengan telinga manusia).
