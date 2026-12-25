# Skrip Google Flow

Dipakai lewat browser Orca yang sudah masuk ke akun pemilik. Jalankan dari root repo. Ganti `ID_HALAMAN_FLOW` dengan id tab dari `orca tab list`, dan sesuaikan jalur `/tmp` serta batas kredit.

- `gen720.py <shot> A|B <detik> <frame awal | gambar+video> [frame akhir]`: kirim satu klip 720p. Batal kalau biaya di panel tidak sesuai atau melewati batas.
- `kirim.sh <prompt> <acuan...>` dan `flow2.py`: buat gambar, hanya kalau panel menunjukkan 0 kredit.
- `vgrab.py`, `dl.sh`, `ambil.py`: daftar hasil, unduh klip, unduh gambar.
- `kredit.log`: semua klip berbayar, total 241 kredit.
