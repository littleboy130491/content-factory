# Review Putaran 13: Tadi Sudah Tertarik (Audit Kelancaran Gerak `potongan-15.mp4`)

- **Video yang dinilai:** `edit/potongan-15.mp4` (30,0 dtk, 720 frame, 24 fps), dibandingkan langsung terhadap `edit/potongan-14.mp4`.
- **Metode:** `edit/cek-sentakan.py` gagal dijalankan langsung karena modul `cv2` tidak tersedia di lingkungan Python ini. Sebagai gantinya, digunakan skrip pelacak pergeseran blok (SAD sub-piksel) independen berbasis PIL pada seluruh frame yang diekstrak (`720` frame `p14` dan `720` frame `p15`), lalu diuji silang terhadap lembar `review/frame-15/`, zoom penggaris merah `30 px` (`p15_wrist_ruler.jpg`), serta tontonan segmen penutup.

---

## Ringkasan cepat

Perbaikan di `potongan-15.mp4` **berhasil besar pada kepala, badan kiri, dinding, dan bagian bawah** — sentakan `5,5–6,4 px` pada kepala di `f667, f674, f681, f688, f695, f702, f709, f716` yang dulu ada di `potongan-14` sudah hilang (`max_err` turun dari **`6,37 px` → `1,26 px`**). Fade logo `IMAJINER` (`~0,62 dtk`, `27,92–28,54 dtk`) sangat mulus dan posisi logo sendiri stabil **`0,00 px`**. Semua shot orang lain (**Shot 1, 3, 5, dan 8**) juga **bersih dari sentakan berulang**.

Namun **bagian bawah-kanan di bawah logo masih belum mulus**: tepat pada frame siklus 7-frame yang sama (`f667, f674, f681, f688, f695, f702, f709, f716`), **tangan/jari kanan tepat di bawah buku masih melompat `(+2, +6) px` (`5,39–7,62 px`)** dan **area leher/bahu kanan dekat buku masih tersentak `(-1, -3) px` (`2,00–3,16 px`)**, sedangkan kepala diam. Ditambah laju buku `~3,4 putaran/dtk` pada `24 fps` (`~51°/frame`), bagian penutup masih menyisakan kesan berdenyut/patah-patah.

---

## 1. Perbandingan pengukuran Shot 10 (`571–719`, `23,79–30,00 dtk`): `p14` vs `p15`

*`max_err` = simpangan terbesar vektor pergeseran `(dx, dy)` terhadap median lokal 7 frame.*

| Wilayah | `potongan-14` (`max_err`) | `potongan-15` (`max_err`) | Catatan |
|---|---|---|---|
| `dinding` | `1,15 px` (`f681`) | **`0,65 px`** (`f634`) | Bersih, tanpa lonjakan `>1,2 px` atau gelombang. |
| `kepala` | **`6,37 px`** (`f702`, 8 reversals) | **`1,26 px`** (`f613`, 1 reversal) | Menangkap seluruh sentakan lama `p14` (`613: 2,79; 667: 5,84; 674: 5,83; 681: 6,37; 688: 5,49; 695: 5,79; 702: 6,37; 709: 5,52; 716: 5,86 px`). Di `p15`, seluruh sentakan `667–716` turun ke `0,0–1,0 px`. |
| `badan` | **`4,74 px`** (`f681`) | **`1,98 px`** (`f613`) | Sentakan lama `667–716` (`3,61–4,74 px`) sebagian besar hilang; masih ada sisa kecil `f681 (1,54 px)` & `f702 (1,53 px)`. |
| `bawah` | **`2,25 px`** (`f681`, 5 reversals) | **`0,99 px`** (`f668`) | Bersih, `0` lonjakan `>1,2 px`. |
| `lengan` (umum) | `7,26 px` (`f702`) | `3,78 px` (`f710`) | Turun separuh, tetapi masih berosilasi. |
| `tangan` (umum) | `9,22 px` (`f667`) | `6,00 px` (`f667`) | Masih melonjak periodik. |
| `buku` | `5,37 px` (`f681`) | `4,48 px` (`f613`) | Berkurang, sisa di `f613–614` dan siklus `f667`. |
| `logo_teks` (`f680–719`) | — | **`0,00 px`** | Stabil penuh; fade-in `27,92–28,54 dtk` (`~0,62 dtk`) halus. |

### Pengukuran wilayah bersih `p15` di bawah logo (`f660–719`)
| Wilayah | `max_err` | Pola berulang tiap 7 frame (`f667, f674, f681, f688, f695, f702, f709, f716`) |
|---|---|---|
| `jari_bawah` (`545–645, 375–455`) | **`7,62 px`** (`f674`) | Melompat **`(+2, +6) px`** pada `f667 (6,71), f674 (7,62), f681 (5,39), f688 (3,16), f695 (6,71), f702 (5,39), f709 (5,39), f716 (6,71)`, dan berbalik **`(-2, -3) px`** tiap 2 frame sebelumnya (`f665, f672, f679, f686, f693, f700, f707, f714`). |
| `leher_bahu` (`430–560, 260–355`) | **`3,16 px`** (`f674`) | Tersentak **`(-1, -3) px`** pada frame persis sama: `f667 (3,00), f674 (3,16), f681 (2,00), f688 (3,16), f695 (3,00), f702 (2,00), f709 (3,16), f716 (3,00)`. |
| `lengan_bersih` (`460–580, 420–520`) | **`3,16 px`** (`f689`) | Berosilasi bolak-balik `(-1, -2)` ↔ `(+1, +2/+3)` tiap 7 frame. |

*Verifikasi visual (`p15_wrist_ruler.jpg`, garis merah tiap `30 px`):* pada `f666 → f667` dan `f673 → f674`, dagu dan kepala tetap diam, namun **buku jari kanan turun melewati garis merah `~6 px`** dan **kerah/bahu kanan bergeser naik `~3 px`** tepat saat putaran kembali ke sudut awal.

### Pemeriksaan `f613` (`25,54 dtk`, dorongan tangan kiri)
- Di `p14`: `kepala = (+3,0, +1,0)` (`err 2,79 px`), `badan = (+1,9, -1,0)`.
- Di `p15`: `kepala = (+1,5, +1,0)` (`err 1,26 px`), `badan = (+1,9, -1,0)`. Jauh lebih halus pada kepala; `f612–617` mengalir ke kiri tanpa hentakan tajam.

---

## 2. Pemeriksaan cacat baru akibat perbaikan
- **Dinding & rak:** stabil (`dinding max_err 0,65 px`), tidak bergelombang.
- **Tokoh membeku:** tidak — masih ada kedipan & ekspresi hidup (`f666–716`).
- **Kontak ujung jari:** menempel di dasar buku, tidak melayang lepas.
- **Cacat baru/sisa di area dekat buku:** karena kepala sudah distabilkan sementara jari/bahu kanan masih mengikuti siklus 7 frame yang tersentak berlawanan arah (**jari turun `+6 px`, bahu naik `-3 px`**), **bahu/kerah kanan dan tangan kanan jadi tampak berdenyut patah-patah terhadap kepala yang diam**.

---

## 3. Pengukuran sentakan di adegan orang lain (`p15`)

| Shot (frame) | `dinding` | `kepala` | `badan` | `bawah` | Lonjakan `>1,2 px` |
|---|---|---|---|---|---|
| Shot 1 (`0–70`) | `0,67 px` | `1,10 px` | `0,72 px` | `2,87 px` (`f64`) | Hanya `bawah` di `f1–2, f8, f64–65` (gerak tangan/buku jatuh); `0` sentakan kepala/badan/dinding. |
| Shot 3 (`104–132`) | `0,02 px` | `0,15 px` | `0,78 px` | `0,23 px` | Tidak ada (`0`). |
| Shot 5 (`279–305`) | `0,10 px` | `0,90 px` | `0,23 px` | — | Tidak ada (`0`). |
| Shot 8 (`459–505`) | `0,09 px` | `1,59 px` (`f497`) | `1,13 px` | — | Hanya `kepala f497 (dx=+1,0, dy=+3,9)` — gerak menunduk *hadeuh* satu kali, bukan sentakan berulang. |

**Kesimpulan:** seluruh adegan orang selain Shot 10 bersih dari sentakan periodik.

---

## 4. Tontonan kecepatan normal & kejujuran soal `3,4 putaran/dtk` di `24 fps`
- Pada **`27,8–30,0 dtk`**, **logo `IMAJINER`, kepala, dan dinding kini sangat halus** — jauh membaik dibanding `potongan-14`.
- Namun putaran **`~3,4 putaran/dtk` di `24 fps`** berarti hanya **`7 frame` per putaran penuh (`~51°` per frame)**. Secara alami sudut lompat sebesar itu sudah berada di ambang terasa strobing/patah; bila digabung dengan **denyutan vertikal jari `+6 px` dan bahu `-3 px` tiap 7 frame**, mata penonton yang memperhatikan area tengah-kanan masih merasakan gerak penutup yang **"kedut-kedut" / belum benar-benar mulus**.

---

## Daftar temuan

| # | Waktu & frame | Shot | Tingkat | Temuan & bukti |
|---|---|---|---|---|
| 1 | `27,79–29,83 dtk` (`f667, 674, 681, 688, 695, 702, 709, 716`) | 10 | **Wajib** | Pergelangan/jari kanan tepat di bawah buku masih **melompat `(+2, +6) px` (`5,39–7,62 px`)** tiap 7 frame dan berbalik `(-2, -3) px` 2 frame sebelumnya. Terbukti pada pelacakan blok dan `p15_wrist_ruler.jpg`. |
| 2 | `27,79–29,83 dtk` (`f667, 674, 681, 688, 695, 702, 709, 716`) | 10 | **Wajib** | Area leher/bahu kanan dekat buku tersentak naik **`(-1, -3) px` (`2,00–3,16 px`)** pada siklus 7-frame yang sama (sementara kepala diam), dan lengan kanan berosilasi `1,41–3,16 px` — menciptakan denyutan tak alami di samping buku. |
| 3 | `27,8–30,0 dtk` | 10 | **Sebaiknya** | Laju `~3,4 putaran/dtk` pada `24 fps` (`~51°/frame`) sudah di ambang patah/strobing secara alami. Jika ingin benar-benar mulus di bawah logo, pertimbangkan klip putaran lebih santai (~1,5–2 rev/s) atau berhenti perlahan/blur gerak lebih kuat, tanpa loop pendek 7 frame. |
| 4 | `25,54 dtk` (`f613`) & `f681/f702` | 10 | **Boleh** | Sisa `badan 1,98 px@f613` (saat dorongan) serta residual `1,53–1,54 px@f681/f702` — jauh di bawah `p14` (`4,74 px`). |

---

## Putusan

**BELUM LOLOS.**

Walaupun kepala (`6,37 → 1,26 px`), dinding, bagian bawah, dan fade logo `IMAJINER` (`0,62 dtk`) sudah beres, serta **Shot 1, 3, 5, dan 8 bersih dari sentakan**, area **jari kanan (`+6 px`), bahu/kerah kanan (`-3 px`), dan lengan** di Shot 10 masih berdenyut periodik tepat di `f667, f674, f681, f688, f695, f702, f709, f716` berlawanan dengan kepala yang diam. Karena instruksi tegasnya *"kalau ragu, jangan loloskan"*, versi ini **belum layak dikirim** sebelum denyutan jari/bahu di siklus 7 frame itu dihilangkan (baik dengan memperluas stabilisasi ke tangan/lengan/bahu + menghilangkan loop 7-frame tajam, atau mengganti ekor Shot 10).
