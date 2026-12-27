# Review Putaran 11: Tadi Sudah Tertarik

- **Video yang dinilai:** `edit/potongan-13.mp4` (30,0 dtk, 720 frame, 24 fps, AAC stereo).
- **Cakupan:** lanjutan langsung dari `review/putaran-10.md`, hanya memeriksa temuan putaran 10 dan bagian yang berubah (Shot 1: `0,00–2,96 dtk`; Shot 10: `23,79–30,00 dtk`). Shot lain tidak diulang.
- **Acuan bukti:** `review/frame-13/` (`buka.jpg`, `dorong.jpg`, `jatuh.jpg`, `sambung-tutup.jpg`), ekstraksi 24 fps Shot 1 & Shot 10, uji `adj_diff` & **`phase7_diff`** (dibandingkan terhadap frame sefase satu putaran sebelumnya), serta pengukuran onset audio `potongan-13` vs `potongan-12`.

---

## Ringkasan cepat

Potongan ulang 0 kredit ini **berhasil membereskan keempat temuan Wajib dari putaran 10**. Pada kecepatan normal, **tidak ada lagi hal yang terlihat janggal**: dua jari telunjuk di Shot 10 sudah hilang, sudut gompal besar sudah tertutup/dihindari, sambungan `1,29 dtk` dan `26,33 dtk` mulus sefase, dorongan tangan kiri menyatu dengan mulai berputarnya buku, pose tangan terbuka pasca-jatuh lebih ringkas, dan suara notifikasi/jatuh sinkron dengan gambar.

---

## Pemeriksaan 6 perubahan

### 1. Dua jari di Shot 10 & sambungan `26,33 dtk` (`frame 632`)
- **Hasil:** **BERES.** Tidak ada lagi momen dua telunjuk menopang buku. Di `s10_seam_2633.jpg`, tangan kiri sudah berada terpisah di kanan bawah lalu turun keluar ke tepi meja sementara hanya telunjuk kanan yang menopang buku.
- **Uji sambungan (`26,332 dtk`, `s10 f062`):** `adj_diff = 8,57`, **`phase7_diff = 8,01`** (lebih kecil daripada selisih sefase normal saat buku berputar di sekitarnya: `10,16–17,75`). Di kecepatan normal sambungan tidak terlihat.

### 2. Sudut gompal (Shot 1 & Shot 10)
- **Shot 1 (`buka.jpg`, `s1_seam_129.jpg`):** sudut buku rapi dan utuh; cekungan besar seperti `potongan-12 f021–f023` sudah hilang.
- **Shot 10 (`s10_tail_patches.jpg`, `28,50–29,46 dtk`):** gompal dalam dari `potongan-12` sudah tertambal jauh lebih halus. Bila dibekukan per frame masih tampak kemiringan/papasan tipis di sudut kanan belakang (`28,58`, `28,83`, `29,12`, `29,41 dtk`), namun **tidak terlihat pada kecepatan normal** di bawah logo `IMAJINER`.

### 3. Sambungan Shot 1 di `1,29 dtk` (`frame 31`, geseran halus 8 frame)
- **Uji sambungan (`f31`, `1,292 dtk`):** `adj_diff = 10,62`, **`phase7_diff = 9,39`** (lebih rendah dari rentang normal `12,11–18,07`). Tidak ada lagi *jump cut* ketebalan atau pergeseran buku seperti `potongan-12` (`diff 5,75` tajam).
- **Visual (`s1_seam_129.jpg`):** pada frame beku hanya tampak efek blend gerak tipis di `f31–f33`, menyatu mulus dengan blur putaran saat diputar normal.

### 4. Dorongan tangan kiri Shot 10 (`dorong.jpg`)
- **Hasil:** **BERES.** Pembuangan 2 frame jeda membuat buku langsung mulai berputar begitu tangan kiri melepaskan/mendorong tepi kanan buku, lalu tangan menarik diri dengan lancar. Pada kecepatan normal sebab-akibat dorongan terasa jauh lebih menyambung.

### 5. Tangan terbuka sesudah jatuh & sinkronisasi audio (`1,41` & `2,55 dtk`)
- **Tangan terbuka (`jatuh.jpg`):** dipersingkat menjadi ~0,3 dtk sebelum cut ke Shot 2 — ritme jauh lebih sigap dan lucu.
- **Notifikasi (`>2 kHz`, `p13 - p12`):** tepat di **`1,44 dtk`** (`+21,1 dB`, sesuai target `1,41 dtk`), diikuti reaksi menoleh kaget di `1,50–1,83 dtk`.
- **Buku jatuh (`full-band p13`):** diam relatif di `2,50 dtk` (`-25,3 dB`), lalu melonjak tepat di **`2,56 dtk`** (`-16,9 dB`, `+5,7 dB` vs `p12`), **`2,60–2,62 dtk`** (`+7,8/+8,0 dB`), dan **`2,64 dtk`** (`-14,6 dB`) — sangat sinkron dengan benturan meja di **`~2,55 dtk`** (`jatuh.jpg` baris 4 frame 3) dan rebah rata di `2,67 dtk`.

### 6. Ulangan 21 frame di akhir Shot 10 (`~28,75` & `~29,63 dtk`)
- **Uji sambungan sefase:**
  - Sekitar `28,75 dtk` (`s10 f119–f122`): `adj_diff = 5,99–8,17`, **`phase7_diff = 2,00–2,68`**.
  - Sekitar `29,63 dtk` (`s10 f140–f143`): `adj_diff = 5,96–8,17`, **`phase7_diff = 1,94–2,63`**.
- **Visual:** sambungan ulangan 21 frame **tidak terlihat sama sekali pada kecepatan normal** karena mulus sefase dan fokus penonton tertuju ke logo `IMAJINER`.

---

## Daftar temuan

| # | Waktu & frame | Shot | Tingkat | Catatan |
|---|---|---|---|---|
| 1 | `1,29–1,38 dtk` (`f31–f33`) | 1 | **Boleh** | Efek blend gerak tipis selama transisi 8 frame; hanya tampak saat dibekukan, mulus pada kecepatan normal. |
| 2 | `26,33–26,37 dtk` (`s10 f062–f063`) | 10 | **Boleh** | Pergeseran kecil tangan kiri saat sambungan turun (`phase7_diff 8,01` < normal `10,2–17,8`); tidak mengganggu di kecepatan normal. |
| 3 | `28,50–29,96 dtk` | 10 | **Boleh** | Tambalan sudut kanan belakang menyisakan papasan miring sangat tipis yang ikut berulang tiap 7 frame (~0,29 dtk), serta laju akhir tetap konstan (~3,4 rev/s) di bawah logo `IMAJINER`. Tidak terlihat melompat di kecepatan normal. |
| 4 | `2,56–2,64 dtk` (audio) | 1 | **Boleh** | Sinkronisasi tepat dengan pendaratan `~2,55 dtk`; rasa/kebersihan bunyi tetap perlu didengar langsung oleh telinga manusia. |

Tidak ada temuan tingkat **Wajib** maupun **Sebaiknya**.

---

## Putusan

**LOLOS.**

Keempat temuan **Wajib** dari putaran 10 telah beres dengan rapi tanpa kredit baru, seluruh sambungan sefase (`1,29`, `26,33`, `28,75`, dan `29,63 dtk`) tidak terlihat melompat pada kecepatan normal, dorongan tangan kiri menyambung dengan putaran buku, dan sinkronisasi audio notifikasi (`1,44 dtk`) serta jatuh buku (`2,56 dtk`) tepat sasaran. Sebelum ekspor akhir, cukup dengarkan sekali lagi dengan telinga manusia untuk memastikan rasa musik dan bunyi jatuhnya pas.
