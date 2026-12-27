# Review Putaran 10: Tadi Sudah Tertarik

- **Video yang dinilai:** `edit/potongan-12.mp4` (30,0 dtk, 1280×720, 24 fps, AAC stereo).
- **Acuan:** `review/putaran-9.md`, `review/frame-12/` (`buka-01..06`, `tutup-01..13`, `semua`), `refs/gerak/putar-buku-cc.mp4`, dan `refs/acuan/wajah.jpg`.
- **Cakupan:** hanya memeriksa Shot 1 (`0,00–2,96 dtk`), Shot 10 (`23,79–30,00 dtk`), sambungan klip (`0,96` & `27,04 dtk`), tutup laptop (`1,1–2,5 dtk`), audio notifikasi/jatuh, wajah terhadap bible, dan kesinambungan ke Shot 3.
- **Metode:** ditonton pada kecepatan normal terlebih dulu, lalu diperiksa per frame 24 fps, diukur selisih piksel sambungan, dibandingkan langsung dengan rekaman asli `putar-buku-cc.mp4`, serta diperiksa audio onset-nya.

---

## Ringkasan cepat

Pengambilan jatuh tidak sengaja di Shot 1 (`1,33–2,33 dtk`) **akhirnya berhasil secara akting**: notifikasi `1,22 dtk`, wajah kaget menoleh, buku oleng, lalu jatuh menyentuh meja di `2,33 dtk`. Tutup laptop `1,1–2,5 dtk` bersih, wajah cocok dengan `refs/acuan/wajah.jpg`, dan kesinambungan ke Shot 3 rapi.

Namun **bagian putaran buku di Shot 1 dan Shot 10 GAGAL uji ketat** — ada **4 temuan Wajib** yang akan langsung terlihat janggal oleh penonton biasa maupun pemilik: dua jari telunjuk menopang buku sekaligus di Shot 10 (`26,0–27,1 dtk`) diikuti lompatan di `27,04 dtk`, bentuk buku melengkung lunak seperti bantal busa dengan sudut kanan atas gompal/cekung di kedua shot, sambungan `0,96 dtk` Shot 1 yang melompat tajam, serta dorongan tangan kiri di Shot 10 (`24,9–25,5 dtk`) yang tidak menyambung sebagai penyebab putaran.

---

## Hasil per poin pemeriksaan

### 1. Putaran dibanding `refs/gerak/putar-buku-cc.mp4`
- **Rekaman asli (`putar-buku-cc.mp4`):** buku tipis persegi panjang selalu kaku, sudut tegas, goyangan miring nyata (`~5°–15°`), jari/lengan ikut bergeser mencari titik berat, dan warna/tepi bergantian konsisten mengikuti rotasi 3D.
- **`potongan-12.mp4`:** buku tampak **terlalu tebal dan membulat seperti bantal busa biru lembut**, sudut kanan-atas berulang kali **gompal/cekung ke dalam** (mis. `S1 f021–f023` di `0,833–0,917 dtk` dan `S10 29,08–29,33 dtk`), tidak ada goyangan titik berat alami saat berputar, dan sisi putih/biru tidak bergantian membentuk siklus 360° yang konsisten.

### 2. Kontak ujung telunjuk kanan
- Di Shot 1 (`0,00–1,92 dtk`), ujung telunjuk kanan menempel cukup konsisten di tengah bawah buku (hanya di beberapa frame `f021–f023` buku terlihat melebar/gompal).
- **Di Shot 10 (`26,00–27,15 dtk`), gagal:** jari telunjuk kiri ikut naik menopang buku di sebelah telunjuk kanan, membentuk **dua titik tumpu terpisah** — secara fisika mustahil buku bisa terus berputar mulus di atas dua jari.

### 3. Shot 10 (`23,79–30,00 dtk`) — Dorongan tangan kiri & anatomi
- **Kausalitas gagal (`24,91–25,50 dtk`, `f028–f042`):** jari tangan kiri lepas di `f030` (`24,998 dtk`) saat buku masih nyaris diam, melayang di belakang tepi atas buku di `f032–f034` (`25,08–25,17 dtk`), lalu buku baru mulai berputar cepat di `f036–f042` (`25,25–25,50 dtk`) saat tangan hanya mengipas udara kosong. Tidak tampak adanya kontak dorongan yang memicu putaran.
- **Tangan & jari:** tidak ada jumlah jari berlebih yang ekstrem, tetapi kemunculan **dua telunjuk menopang buku** (`26,00–27,15 dtk`) sangat merusak kepercayaan gambar.

### 4. Sambungan klip (`0,96 dtk` dan `27,04 dtk`)
- **Shot 1 di `0,96 dtk` (`f023 → f024`):** **melompat jelas (`diff = 5,75`**, >3× frame sekitar yang hanya `1,28–1,92`). Buku yang tebal dan gompal di `f023` (`0,917 dtk`) mendadak bergeser ke kanan, menipis/datar, dan gompalnya hilang seketika di `f024` (`0,958 dtk`).
- **Shot 10 di `27,04 dtk` (`f078 → f079`):** **`diff = 2,41`** (>2× frame `f075–f078` yaitu `0,86–1,21`). Jari telunjuk kiri yang ikut menopang buku mendadak ditarik turun cepat dan buku bergeser sudutnya. Selain itu, ekor Shot 10 (`28,75–29,91 dtk`) terdeteksi **mengulang potongan awal Shot 1 (`0,25–0,79 dtk`, `MAE 5,05–5,70`)**, termasuk gompal di sudut kanan atasnya.

### 5. Jatuh di Shot 1 & sinkronisasi suara
- **Akting & sebab-akibat:** **baik.** Notifikasi berbunyi tepat di **`1,22 dtk`** (`+21,5 dB` pada `>2 kHz` dibanding `potongan-11`, sesuai target `1,20 dtk`). Tokoh kaget menoleh (`1,33–1,67 dtk`), buku miring bertahap (`1,917–2,125 dtk`), lepas di `2,167–2,208 dtk`, jatuh tajam secara wajar, dan mendarat rata di **`f057` (`2,333 dtk`)**.
- **Suara jatuh:** puncak audio `2,32 dtk` (`-12,1 dB`, naik tajam dari `-24,7 dB` di `2,24 dtk`) **sinkron** tepat dengan pendaratan `2,333 dtk`. *(Catatan kecil: tingkat energi `-12,1` s.d. `-12,6 dB` bertahan sampai `2,44 dtk`, perlu dicek telinga manusia agar terasa seperti satu bentur bersih.)*

### 6. Tutup laptop `1,1–2,5 dtk`
- **Bersih.** Hasil uji stabilitas area tutup laptop (`x=760..1080, y=350..600`): `lid_diff = 0,83–1,23`. Tidak ada bekas tambalan, halo, maupun kedipan.

### 7. Wajah vs `refs/acuan/wajah.jpg` & kesinambungan ke Shot 3
- **Wajah:** sangat cocok di Shot 1 (`0,5`, `2,2 dtk`) dan Shot 10 (`24,5`, `29,0 dtk`) — mata, alis, hidung, rahang, rambut, telinga, usia, dan polo navy sesuai foto bible.
- **Kesinambungan ke Shot 3:** letak buku diam di akhir Shot 1 (`2,88 dtk`, sejajar tepi laptop tepat di kanan kipas warna) cocok dengan awal Shot 3 (`4,35 dtk`).

---

## Daftar temuan

| # | Waktu & frame | Shot | Tingkat | Temuan & bukti |
|---|---|---|---|---|
| 1 | `26,00–27,15 dtk` (`f054–f081`, sambungan `f079` `27,04 dtk`) | 10 | **Wajib** | Jari telunjuk kiri ikut naik menopang buku bersama telunjuk kanan (**dua jari menopang buku yang berputar**, mustahil secara fisika), lalu mendadak melompat turun di sambungan `27,04 dtk` (`diff = 2,41`, vs `0,86–1,21` sebelumnya). Bukti: `tutup-07.jpg`, `s10_seam_2704.jpg`. |
| 2 | `0,00–1,00 dtk` (`f021–f023`) & `27,08–29,83 dtk` (`29,08–29,33 dtk`) | 1 & 10 | **Wajib** | Buku tampak **lunak/membulat seperti bantal busa biru** dan **sudut kanan atasnya gompal/cekung ke dalam** di `S1 f021–f023` (`0,833–0,917 dtk`) serta berulang di `S10 29,08–29,33 dtk` (ekor Shot 10 `28,75–29,91 dtk` cocok linear dengan `S1 0,25–0,79 dtk`, `MAE 5,05–5,70`). Bukti: `spin_compare.jpg`, `s1_seam_096.jpg`. |
| 3 | `0,917 → 0,958 dtk` (`f023 → f024`) | 1 | **Wajib** | Sambungan klip sangat terlihat (**`diff = 5,75`**, >3× frame sekitar): buku mendadak bergeser kanan, berubah lebih tipis/datar, dan gompal di sudut kanan atas hilang seketika. Bukti: `s1_seam_096.jpg`. |
| 4 | `24,91–25,50 dtk` (`f028–f042`) | 10 | **Wajib** | Dorongan tangan kiri tidak terlihat memicu putaran: tangan lepas di `f030` saat buku masih diam, melayang di belakang tepi buku (`f032–f034`), lalu buku baru berputar cepat saat tangan mengipas udara kosong (`f036–f042`). Bukti: `s10_push.jpg`, `tutup-04.jpg`. |
| 5 | `2,29–2,88 dtk` (`f056–f070`) | 1 | **Sebaiknya** | Sesudah buku jatuh, telapak tangan kanan membuka datar dengan ibu jari teracung tegak (pose canggung mirip *"silakan dilihat"*) selama ~0,6 dtk sampai cut. Bukti: `s1_fall_24fps.jpg`, `s1_vs_s3.jpg`. |
| 6 | `0,00–1,00 dtk` & `27,08–29,83 dtk` | 1 & 10 | **Sebaiknya** | Dibanding `refs/gerak/putar-buku-cc.mp4`, buku tidak menunjukkan goyangan titik berat alami dan pergantian sisi putih/punggung biru tidak membentuk siklus rotasi 360° yang konsisten. Bukti: `spin_compare.jpg`. |
| 7 | `2,32–2,44 dtk` (audio) | 1 | **Boleh** | Onset bunyi jatuh (`2,32 dtk`) sinkron dengan `f057` (`2,333 dtk`), tetapi energi kuat bertahan sampai `2,44 dtk`; perlu dicek telinga manusia agar terdengar seperti satu bentur bersih. |

---

## Putusan

**BELUM LOLOS.**

Walau alur jatuh tidak sengaja di Shot 1 (`1,22–2,33 dtk`), kebersihan tutup laptop, wajah bible, dan kesinambungan ke Shot 3 sudah bagus, **putaran buku di Shot 1 dan Shot 10 masih mengandung 4 cacat Wajib yang langsung terlihat pada tontonan pertama** (dua telunjuk menopang buku sekaligus + lompatan `27,04 dtk`, bentuk buku lunak/gompal yang diulang dari Shot 1 ke ekor Shot 10, jump cut `0,96 dtk`, serta dorongan tangan kiri yang tidak masuk akal). Dengan sejarah tiga kali penolakan pemilik pada konsep putaran buku yang sama, versi ini **tidak aman** dikirim.
