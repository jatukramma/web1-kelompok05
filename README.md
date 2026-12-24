# 1001 Macam Dessert Kalimantan Selatan

Tugas akhir kelompok Pemrograman Web 1 (TIF1303). Website statis dan dashboard admin untuk organisasi fiktif **Dapur Wadai Banua**, usaha wadai khas Banjar. Seluruh data fiktif.

## Anggota

| Anggota | Nama | NIM | Peran |
| --- | --- | --- | --- |
| A | Muhammad Fajeri Ramadhan | 2510010492 | Ketua dan Integrator |
| B | Alfayet Romdoni | 2510010275 | Penanggung jawab website statis |
| C | Amanda Casqia | 2510010398 | Penanggung jawab dashboard data |
| D | Andika Ega Ferriandi | 2510010117 | Penguji dan Dokumentasi |

## Tautan

- Situs: (https://github.com/jatukramma/web1-kelompok05)
- Dashboard: (https://github.com/jatukramma/web1-kelompok05/tree/main/admin)
- Video presentasi: (isi sebelum batas M3)

## Peta halaman

| Bagian | Halaman | Pemilik |
| --- | --- | --- |
| Website | `index.html` Beranda | A |
| Website | `tentang.html` Tentang | B |
| Website | `katalog.html` Katalog | D |
| Website | `kontak.html` Kontak | C |
| Dashboard | `admin/index.html` Ringkasan | A |
| Dashboard | `admin/pesanan.html` Pesanan | C |
| Dashboard | `admin/laporan.html` Laporan | B |
| Dashboard | `admin/pengaturan.html` Pengaturan | D |

Website punya tautan "Admin" di footer, dan dashboard punya tautan "Lihat website".

## Cara menjalankan

Tidak ada proses build. Buka folder proyek di VS Code, lalu jalankan salah satu:

- Ekstensi Live Server, klik "Go Live".
- Terminal: `python3 -m http.server 8000`, lalu buka http://localhost:8000

Dashboard memuat Bootstrap dari CDN, jadi perlu koneksi internet.

## Sumber aset

| Aset | Sumber | Lisensi |
| --- | --- | --- |
| Bootstrap 5.3.9 | https://getbootstrap.com | MIT |
| Bootstrap Icons 1.13.2 | https://icons.getbootstrap.com | MIT |
| Font Nunito dan Playfair Display | Google Fonts | SIL OFL |
| Logo dan banner (assets/img/logo.svg) | Disediakan kelompok (isi: pembuat dan alat yang dipakai) | (isi) |
| Foto dan video | `assets/img/dapur.webp` | Theo Crazzolara, https://unsplash.com/photos/aTGK0ptD5no | Unsplash License | |

## Catatan

- Panduan gaya: `DESIGN.md`. Logbook: `docs/logbook.md`. Catatan penggunaan AI: `docs/catatan-ai.md`.
- Panduan kerja tim: `docs/panduan-tim.md`.
