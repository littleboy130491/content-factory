# Review Putaran 14: Tadi Sudah Tertarik (`potongan-16.mp4`)

- **Video yang dinilai:** `edit/potongan-16.mp4` (30,0 dtk, 720 frame, 24 fps, AAC stereo).
- **Pembanding:** `edit/potongan-15.mp4`, `edit/potongan-14.mp4`, dan temuan sebelumnya di `review/putaran-13.md`.
- **Metode:** pelacak pergeseran blok SAD sub-piksel yang sama seperti putaran 13 pada seluruh wilayah (`dinding`, `kepala`, `badan`, `bawah`, `jari_bawah`, `lengan_bersih`, `leher_bahu`), uji statis/foto `f648 → f719`, cek diff per frame di sekitar `f629` dan `f31`, cek identitas `3–24 dtk` vs `potongan-14`, serta inspeksi visual zoom pada `p16_f625_645.jpg`, `p16_f26_45.jpg`, dan `p16_book_edge_ultra.jpg`.

---

## Ringkasan cepat

Penyusunan ulang di atas satu gambar dasar pada bagian logo **berhasil total menghilangkan semua sentakan 7-frame dari putaran 13**: `dinding`, `kepala`, `badan`, `bawah`, `lengan_bersih`, dan `leher_bahu` di `f660–f719` semuanya turun ke **`0,00 px`**, dan `jari_bawah` turun dari **`7,62 px` → `1,00 px`** (`0` lonjakan `>1,0 px`). Bagian `3–24 dtk` juga terbukti identik dengan `potongan-14`.

Namun **pemindahan sambungan ke `f629` (`26,21 dtk`) menimbulkan satu cacat baru yang sangat jelas** (`buku 22,60`, `dagu/leher 16,28`, `lamp/map/lemari 8,95`), diikuti lonjakan kedua di **`f632`** (`buku 17,56`, `dagu/leher 13,25`): tangan kiri melompat turun dari terbuka menjadi kepalan, buku berganti sisi mendadak, binder/lampu/lemari bergeser, dan muncul smear abu-abu samar di dinding tepat di atas kanan buku.

---

## 1. Status 3 temuan putaran 13 (`f660–f719`, di bawah logo)

| Wilayah | `potongan-15` (`max_err`) | `potongan-16` (`max_err`) | Status |
|---|---|---|---|
| `dinding` | `0,65 px` | **`0,00 px`** (`avgMAD 0,71`) | **Selesai** |
| `kepala` | `1,26 px` | **`0,00 px`** (`avgMAD 0,63`) | **Selesai** |
| `badan` | `1,98 px` | **`0,00 px`** (`avgMAD 0,47`) | **Selesai** |
| `bawah` | `0,99 px` | **`0,00 px`** (`avgMAD 0,31`) | **Selesai** |
| `jari_bawah` | **`7,62 px`** (`f674`) | **`1,00 px`** (`avgMAD 1,61`, `0` spike `>1,0`) | **Selesai** |
| `lengan_bersih` | **`3,16 px`** (`f689`) | **`0,00 px`** (`avgMAD 0,40`) | **Selesai** |
| `leher_bahu` | **`3,16 px`** (`f674`) | **`0,00 px`** (`avgMAD 2,79`, hanya tepi buku) | **Selesai** |
| Kecepatan putar | `~3,4 putaran/dtk` | `~3,4 putaran/dtk` | **Belum berubah** (tetap catatan `Sebaiknya`) |

---

## 2. Pemeriksaan `f625–f645` (`26,04–26,88 dtk`) dan `f26–f45` (`1,08–1,88 dtk`)

### `f625–f645` (sambungan `f629`)
- **Diff frame ke frame:**
  - `f626–f628` (normal): `buku 5,88–9,37`, `lamp/map/lemari 3,49–4,14`, `dagu/leher 3,64–5,11`.
  - **`f629` (`26,21 dtk`)**: **`buku = 22,60` (~3,8×), `dagu/leher = 16,28` (~4,5×), `lamp/map/lemari = 8,95` (~2,6×)**.
  - `f630–f631`: `buku 11,21–12,13`, `lamp/map/lemari 3,42–5,60`, `dagu/leher 5,16–7,10`.
  - **`f632` (`26,33 dtk`)**: **`buku = 17,56`, `dagu/leher = 13,25`, `lamp/map/lemari = 6,67`**.
- **Yang terlihat (`p16_f625_645.jpg`, `p16_book_edge_ultra.jpg`):**
  - Pada `f628 → f629`, **tangan kiri melompat turun** dari posisi terbuka tinggi ke kepalan rendah, **buku bergeser dan berganti sisi** (dari biru bulat ke tepi putih tebal), **map/binder, lampu, dan tepi lemari ikut bergeser**, dan muncul **smear abu-abu samar di dinding kuning** tepat di atas tepi kanan buku.
  - Pada `f635` (`26,46 dtk`), tampak garis tipis bergerigi kecokelatan menempel di tepi kanan rahang/dagu.
  - Di luar zona logo (`f571–f659`), masih terukur `leher_bahu max_err 5,10 px@f614` (`f612: 2,83; f613: 4,00; f614: 5,10; f629: 3,00; f632: 3,61`) dan `jari_bawah max_err 4,47 px@f642` (`f613: 3,16; f642: 4,47; f643: 3,16`).

### `f26–f45` (sambungan Shot 1 sekitar `1,29 dtk` / `f31`)
- **Diff frame ke frame:** `f28–f30` (`buku 5,78–6,15`, `lamp/map/lemari 2,24–4,66`, `dagu/leher 1,95–2,56`) → **`f31` (`buku 8,64`, `lamp/map/lemari 6,12`, `dagu/leher 4,28`)** → `f32–f33` (`buku 5,99–7,16`, `lamp/map/lemari 2,68–3,29`, `dagu/leher 1,89–2,39`).
- **Visual (`p16_f26_45.jpg`):** jauh lebih bersih dibanding `f629` — tidak ada lompatan tangan kiri besar. Hanya tampak blend gerak lembut pada buku dan sedikit kedipan halus di lampu/lemari/dagu tepat di `f31`.

---

## 3. Bagian logo (`f648–f719`, `27,0–30,0 dtk`)
- **Apakah tokoh membeku seperti foto?**
  - `f648 → f660`: masih bergerak jelas (`kepala MAE 15,44`, `mata 17,44`, `badan 7,38`, `jari 21,08`).
  - `f660 → f675`: masih melambat (`kepala 7,98`, `mata 8,77`, `jari 8,47`).
  - **`f665 → f719` (`27,71–29,96 dtk`, ~2,25 dtk):** tokoh hampir diam total (`kepala MAE 2,03`, `mata 2,15`, `badan 1,89`, `dinding 1,11`, `max_err 0,00 px`). Tidak ada kedipan maupun napas terlihat — di kecepatan normal terasa seperti fokus datar yang tenang, namun sedikit kaku seperti foto diam bila diperhatikan lama.
- **Ujung jari & tepi buku (`p16_book_edge_ultra.jpg`):** ujung jari kanan tetap menempel bersih di dasar buku (`f650`, `f675`, `f705`). Tepi buku tidak tampak seperti tempelan kasar (tidak ada halo kuning keras), meski di `f705` (`29,38 dtk`) sudut atas kanan buku tampak sedikit bergelombang tipis.

---

## 4. Cek bagian lain (`3–24 dtk`, `f72–f575`) vs `potongan-14`
- **Video:** sampel tiap 4 frame dari `f72` sampai `f575` menghasilkan **`max_MAE = 0,000`** (`0` frame berubah).
- **Audio:** dibandingkan mentah (`3–24 dtk`, `8 kHz mono`), hasilnya **identik byte-per-byte** (`AUDIO 3-24s IDENTICAL`).

---

## Daftar temuan

| # | Frame & waktu | Shot | Tingkat | Angka & bukti |
|---|---|---|---|---|
| 1 | `f628 → f629` (`26,17–26,21 dtk`) & `f632` (`26,33 dtk`) | 10 | **Wajib** | Lompatan keras di sambungan baru: `f629` (`buku 22,60`, `dagu/leher 16,28`, `lamp/map/lemari 8,95`) dan `f632` (`buku 17,56`, `dagu/leher 13,25`, `lamp/map/lemari 6,67`). Tangan kiri melompat dari terbuka tinggi menjadi kepalan rendah, buku berganti sisi mendadak, binder/lampu/lemari bergeser, dan tampak smear abu-abu samar di dinding kanan buku (`p16_f625_645.jpg`, `p16_book_edge_ultra.jpg`). |
| 2 | `f612–614` & `f641–643` | 10 | **Sebaiknya** | Di luar zona logo masih ada lonjakan singkat `leher_bahu 4,00–5,10 px@f613–614` dan `jari_bawah 4,47 px@f642` / `3,16 px@f643`. |
| 3 | `f665–719` (`27,71–29,96 dtk`) | 10 | **Sebaiknya** | Tokoh nyaris diam seperti foto selama ~2,25 dtk di bawah logo (`kepala MAE 2,03`, `mata 2,15`, `badan 1,89`, `max_err 0,00 px`). Menghilangkan sentakan, tetapi terasa agak kaku bila diperhatikan. |
| 4 | `f660–719` (`27,5–30,0 dtk`) | 10 | **Sebaiknya** | Laju putar buku tetap `~3,4 putaran/dtk` di `24 fps` (`~51°/frame`, belum berubah dari putaran 13). |
| 5 | `f31` (`1,29 dtk`) | 1 | **Boleh** | Lonjakan jauh lebih halus dari `f629` (`buku 8,64`, `lamp/map/lemari 6,12`, `dagu/leher 4,28`); tampak sedikit kedipan lampu/lemari dan blend buku saat dijeda. |
| 6 | `f635` & `f705` | 10 | **Boleh** | Garis tipis bergerigi di tepi kanan rahang/dagu (`f635`) dan sedikit gelombang halus di tepi atas kanan buku (`f705`); hanya terlihat saat di-zoom (`p16_book_edge_ultra.jpg`). |

---

## Putusan

**BELUM LOLOS.**

Sentakan 7-frame di bawah logo (`f660–f719`) sudah benar-benar beres (`0,00 px` pada kepala/badan/dinding/lengan/leher, `1,00 px` pada jari), dan `3–24 dtk` identik dengan `potongan-14`. Namun sambungan baru di **`f629` (`26,21 dtk`)** dan lonjakan **`f632` (`26,33 dtk`)** justru menimbulkan lompatan besar yang langsung terlihat pada tangan kiri, buku, dagu/leher, dan latar belakang. Haluskan atau pindahkan kembali sambungan `f629–f632` itu sebelum video layak dikirim.
