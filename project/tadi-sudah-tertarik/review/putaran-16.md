# Review Putaran 16: Tadi Sudah Tertarik (`potongan-18.mp4`)

- **Video yang dinilai:** `edit/potongan-18.mp4` (30,0 dtk, 720 frame, 24 fps, AAC stereo).
- **Cakupan:** pemeriksaan **penuh** atas 3 klip baru — Shot 1 (`f0–70`), Shot 3 (`f104–132`), dan Shot 10 (`f571–719`) — serta verifikasi kesamaan shot lain terhadap `potongan-17.mp4`.
- **Metode:** pemutaran ketiga klip, ekstraksi seluruh frame 24 fps Shot 1/3/10, perbandingan wajah awal/tengah/akhir terhadap `refs/acuan/wajah.jpg`, kisi rotasi Shot 1 & Shot 10, zoom tumpang tindih buku–wajah, pelacak blok SAD sub-piksel pasca-inversi zoom smoothstep Shot 10 (`(610, 300)`, `z = 1 + 0,07*s`, `s = u²(3-2u)`), verifikasi `f658–663`, cek `scene cuts`, dan analisis onset audio notifikasi/jatuh.

---

## Ringkasan cepat

`potongan-18.mp4` adalah **versi paling alami dan paling utuh sejauh ini**. Buku kini tipis dan meyakinkan, jatuh miring tidak terlalu rapi di atas kipas contoh warna, dan cocok persis dengan Shot 3. Shot 10 menjadi **satu klip utuh tanpa sambungan** dengan akselerasi lalu perlambatan nyata (`~3,0 → ~2,0 → ~1,5 rev/s`), **bebas sentakan periodik**, dan kamera maju pelan yang halus. Wajah awal, tengah, dan akhir di ketiga klip sangat cocok dengan `refs/acuan/wajah.jpg`.

Satu hal yang perlu dicatat jujur terhadap syarat pemilik: pada **`d`**, tangan kiri memang hanya memberi momentum awal, namun **ayunan jari penopang di awal (`f585–610`) masih sangat halus** (lebih seperti geseran lurus `-17 px` ke kiri daripada putaran pergelangan tangan yang tegas). Secara keseluruhan di kecepatan normal gerak buku tetap terasa wajar, tidak palsu.

---

## 1. Evaluasi 4 permintaan pemilik (`a`–`d`)

- **`a.` Buku lebih tipis:** **TERPENUHI.** Tipis, ramping, proporsional, dan wajar diputar di ujung jari di Shot 1, Shot 3, dan Shot 10.
- **`b.` Jatuh di awal tidak terlalu rapi:** **TERPENUHI.** Di `f55–f70` (`2,29–2,92 dtk`), buku mendarat miring diagonal menimpa sebagian kipas contoh warna, tidak sejajar rapi dengan laptop.
- **`c.` Shot 3 cocok dengan akhir Shot 1:** **TERPENUHI.** Pada `s1_vs_s3.jpg` (`S1 f69–70` vs `S3 f104, f126`), warna biru-abu, ketebalan tipis, tepi kertas krem-putih, sudut miring, dan letaknya di atas sudut kanan kipas contoh warna **sama persis**.
- **`d.` Tangan kiri hanya memberi momentum awal; jari penopang tampak mengayun di awal:** **TERPENUHI SEBAGIAN (`Sebaiknya`).**
  - Tangan kiri bekerja sangat baik (`f571–593`, `23,79–24,71 dtk`): mendorong pelan tepi kanan buku lalu turun rapi ke meja (`f595–605`).
  - Namun dari pengukuran pergeseran jari penopang (`f585–630`): pada **`f585–604` (`24,38–25,17 dtk`)**, telunjuk kanan hanya **bergeser lurus ke kiri (`cum dx = -16,9 px`, `dy = -1,0 px`) sambil tetap tegak**; pada `f605–610` nyaris diam (`dx = -18,2 px`). Goyangan kiri-kanan baru muncul jelas di **`f612–628` (`25,50–26,17 dtk`, `dx: -18 → -25 → -20 px`, `dy: -1 → -12 → -3 px`)** sesudah buku sudah cepat. Bila syarat `d` dipegang harfiah bahwa jari harus jelas *mengayun di awal*, geraknya masih terlalu halus.

---

## 2. Fisika, buku, wajah, dan kesinambungan

### Fisika Shot 1 (`f0–70`) & Shot 10 (`f571–719`)
- **Shot 1 putar & jatuh:** putar stabil **`~2,4–3,0 rev/s`** (`~8–10 frame/putaran`) dengan goyangan lembut dan blur gerak wajar. Buku oleng di `f40–42`, lepas saat tokoh kaget di **`f44` (`1,83 dtk`)**, jatuh miring berputar selama `~11 frame` (`0,46 dtk`, sedikit melayang untuk benda padat tetapi masih wajar untuk buku tipis miring yang menangkap udara), sudutnya menyentuh meja di **`f55` (`2,292 dtk`)**, halaman sedikit terbuka saat memantul tipis (`f55–57`), lalu menutup rebah miring di `f58–59` (`2,42–2,46 dtk`).
- **Shot 10 akselerasi & perlambatan:** satu klip utuh tanpa sambungan! Diam di `f585` → `~0,5 rev/s` (`f597`) → `~1,0 rev/s` (`f609`) → **`~3,0 rev/s`** (`f613–625`, `4 frame/setengah putaran`) → melambat alami ke **`~2,0 rev/s`** (`f669–701`, `12 frame/putaran`) → **`~1,5 rev/s`** (`f701–717`, `16 frame/putaran`). **Tidak ada lagi loop 7-frame.**
- **Kontak ujung jari:** menempel tepat di bawah buku pada seluruh Shot 1 (`f0–42`) dan Shot 10 (`f571–719`).

### Buku & jarak terhadap wajah
- **Konsistensi bentuk:** tipis, warna biru-abu, tepi krem konsisten di ketiga shot. *(Di `S1 f10, f16, f30, f32, f40` dan `f55–57`, halaman atas sedikit berkibar/terbuka — terasa realistis di gerak normal.)*
- **Apakah menembus wajah?** **Tidak.** Pada `s10_face_overlap.jpg` (`f605, f615, f625, f655`) dan `s1_rot_grid.jpg` (`f26, f34, f40`), buku berada di foreground antara kamera dan wajah — **tidak ada bagian hidung/wajah terpotong**, meski secara 2D tepi belakang buku tampak melintas sangat mepet di depan ujung hidung/bibir atas.

### Wajah vs `refs/acuan/wajah.jpg`
- **Shot 1 (`f00, f35, f68`), Shot 3 (`f104, f118, f132`), Shot 10 (`f571, f645, f718`):** **sangat cocok** — bentuk mata, alis, hidung, rahang, rambut, helai dahi, telinga, usia, dan polo navy sesuai foto bible. Ekspresi Shot 10 tenang/datar alami sampai akhir.

### Kesinambungan & shot lain vs `potongan-17`
- Ruangan kuning, denah, tanaman, rak, jam, vas, binder, lampu jamur, papan gabus, kertas klip, kipas warna, laptop/kabel, dan mug **konsisten** di Shot 1, 3, dan 10.
- Titik potong identik: `2,958`, `4,333`, `5,542`, `11,625`, `12,750`, `15,250`, `16,125`, `19,125`, `21,083`, `23,792 dtk`. Sampel frame shot lain (`f85, 160, 290, 340, 410, 480, 540`) selisih tipis `MAE 0,77–1,25` (re-encode/perbedaan seeking; konten tidak berubah; perbedaan byte awal audio `3–23,7 dtk` berasal dari framing re-encode AAC, terlihat `diff_p17 = 0,0 dB` pada segmen tenang Shot 1).

---

## 3. Uji sentakan (pasca-inversi zoom smoothstep Shot 10)

| Shot / wilayah | `max_err` | Lonjakan di zona logo (`f660–719`) | Catatan |
|---|---|---|---|
| **Shot 10** `dinding` | **`0,05 px`** (`f672`) | `0` | Sangat stabil. |
| **Shot 10** `kepala` | **`0,59 px`** (`f617`) | `0` | Sangat stabil. |
| **Shot 10** `badan` | **`1,28 px`** (`f650`) | `0` | Stabil. |
| **Shot 10** `leher_bahu` | **`1,13 px`** (`f662`) | 4 titik `1,00–1,13 px` | Sangat halus, tanpa pola periodik. |
| **Shot 10** `lengan` | **`2,54 px`** (`f638`) | Titik kecil `1,02–1,45 px` | Gerak penyeimbang alami, bukan sentakan 7-frame. |
| **Shot 10** `jari_bawah` | `7,33 px` (`f660`) | *(false positive tepi buku)* | Dicek visual di `f660_check.jpg` (`f658–663`): **jari, buku jari, binder, dan buku mulus**. Lonjakan angka berasal dari tepi kertas putih yang masuk ke kotak ukur. |
| **Shot 1** `dinding` / `kepala` / `badan` | `0,11` / `3,09@f44` / `0,37 px` | — | `f44` adalah momen kaget menoleh. |
| **Shot 3** `dinding` / `kepala` / `badan` | `0,02` / `0,75` / `1,06 px` | — | Bersih. |

---

## 4. Teks, logo, dan sinkronisasi audio
- **Teks & logo:** kalimat 1 (`~24,1–26,1 dtk`), kalimat 2 (`~26,2–27,8 dtk`), dan logo `IMAJINER` (`~28,0–30,0 dtk`) tajam, kontras kuat di atas gradasi gelap bawah, tanpa tumpang tindih.
- **Notifikasi:** tepat di **`1,14 dtk`** (`+19,5 dB` pada `>2 kHz` vs `p17`, sesuai target `1,12 dtk`).
- **Lirikan:** reaksi kepala/alis di `f34–36` (`1,42–1,50 dtk`), mata terkunci ke laptop di `f38–42` (`1,58–1,75 dtk`) — sangat alami (~0,3–0,45 dtk sesudah bunyi).
- **Bunyi jatuh:** tepat mulai di **`2,28 dtk`** (`-14,9 dB`, naik tajam dari `-24,2 dB` di `2,24 dtk`), pas sinkron dengan sudut buku menyentuh meja di **`f55` (`2,292 dtk`)**; aksen `2,34–2,46 dtk` (`-11,3` s.d. `-14,3 dB`) pas dengan halaman menutup rata di `f58–59`.

---

## Daftar temuan

| # | Frame & waktu | Shot | Tingkat | Catatan |
|---|---|---|---|---|
| 1 | `f585–610` (`24,38–25,42 dtk`) | 10 | **Sebaiknya** | Syarat `d` terpenuhi sebagian: tangan kiri bagus hanya memberi momentum awal, namun telunjuk kanan lebih tampak **bergeser lurus ke kiri (`dx = -17 px, dy = -1 px`)** sambil tetap tegak daripada mengayun jelas di awal; goyangan baru jelas di `f612–628` sesudah buku cepat. |
| 2 | `f44–55` (`1,83–2,29 dtk`) | 1 | **Boleh** | Jatuh bebas memakan `~11 frame` (`0,46 dtk`), sedikit melayang dibanding benda padat, namun masih wajar untuk buku tipis miring yang menangkap hambatan udara. |
| 3 | `f26, f34, f40` & `f605, f615, f625, f655` | 1 & 10 | **Boleh** | Tepi belakang buku melintas sangat mepet di depan ujung hidung/bibir atas (foreground, tidak menembus wajah). |
| 4 | `f10, f16, f30, f32, f40, f55–57` & `f673, f713` | 1 & 10 | **Boleh** | Halaman atas sedikit berkibar/terbuka saat berputar dan memantul di Shot 1 (justru alami); ada sedikit gelombang blur tipis di `f673/f713`. |
| 5 | Audio | 1–10 | **Boleh** | Timing notif (`1,14 dtk`) dan jatuh (`2,28 dtk`) pas; rasa musik/SFX tetap perlu didengar langsung dengan telinga manusia. |

Tidak ada temuan tingkat **Wajib**.

---

## Putusan

**LOLOS.**

`potongan-18.mp4` adalah pencapaian terbaik sepanjang proyek: buku tipis dan realistis (`a`), jatuh miring natural (`b`), cocok persis dengan Shot 3 (`c`), satu klip utuh di Shot 10 yang benar-benar berakselerasi lalu melambat (`~3,0 → ~1,5 rev/s`), bebas sentakan di bawah logo (`dinding 0,05`, `kepala 0,59`, `leher_bahu 1,13 px`), wajah sangat cocok dengan bible, teks/logo jelas, dan audio notifikasi/jatuh tepat. Satu-satunya catatan yang layak diketahui pemilik adalah **`Sebaiknya` #1** (ayunan jari penopang di awal Shot 10 masih sangat halus bila diharapkan terlihat tegas sebagai sumber percepatan).
