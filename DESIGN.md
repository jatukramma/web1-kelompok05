# DESIGN.md - Dapur Wadai Banua

Arah desain: hangat dan jelas, seperti dapur wadai di pasar. Warna diambil dari bahan wadai (daun pandan, gula merah, kuning telur, santan), bukan dari referensi situs lain. Arah ini dibuat tanpa membandingkan situs nyata, jadi tim boleh mengubahnya bila punya referensi sendiri. Semua halaman memakai nama variabel, tidak memakai nilai warna mentah.

## Warna

| Token CSS | Nilai | Peran | Dipakai di |
| --- | --- | --- | --- |
| `--warna-pandan` | #2F6B3A | Aksi utama dan tautan | Tombol, tautan, `--bs-primary` dashboard |
| `--warna-pandan-tua` | #1F4A28 | Hover, judul, latar footer | Judul halaman, footer |
| `--warna-gula` | #8A4B24 | Aksen teks | Harga, label kecil |
| `--warna-telur` | #F2B93B | Sorotan non-teks | Garis menu aktif, lencana. Jangan untuk teks di latar terang |
| `--warna-santan` | #FFF8EA | Latar halaman | Body |
| `--warna-kertas` | #FFFFFF | Kartu dan kolom isian | Kartu, input |
| `--warna-teks` | #2B211C | Teks isi | Semua paragraf |
| `--warna-teks-redup` | #6B5B4E | Teks pendukung | Keterangan, caption |
| `--warna-garis` | #E3D6BC | Garis dan batas | Border, pemisah |
| `--warna-galat` | #A3281F | Pesan galat | Validasi formulir |

Kontras yang sudah dihitung (batas WCAG: 4,5:1 untuk teks biasa):

| Pasangan | Rasio |
| --- | --- |
| Teks di atas santan | 14,9:1 |
| Teks redup di atas santan | 6,1:1 |
| Pandan (tautan) di atas santan | 6,0:1 |
| Santan (teks tombol) di atas pandan | 6,0:1 |
| Gula merah di atas santan | 6,4:1 |
| Santan di atas pandan tua (footer) | 9,6:1 |
| Galat di atas santan | 6,9:1 |
| Telur di atas pandan tua (hover footer) | 5,7:1 |
| Putih di atas pandan (navbar admin) | 6,4:1 |

Mode gelap dashboard (bonus, dikerjakan B) memakai `data-bs-theme="dark"`. Nilai awalnya sudah ada di `admin/css/admin.css`. Saat dikerjakan, uji ulang kontrasnya.

## Tipografi

| Peran | Font | Catatan |
| --- | --- | --- |
| Judul | Playfair Display 700 | Cadangan Georgia, serif |
| Isi | Nunito 400, 600, 700 | Cadangan system-ui, sans-serif |

Skala ukuran: 0,875 / 1 / 1,125 / 1,375 / 1,75 rem, dan judul utama `clamp(2rem, 5vw, 3rem)`. Isi minimal 16 px, tinggi baris 1,6, panjang baris maksimal 70 karakter. Di dashboard, tipografi memakai utilitas Bootstrap (`h2`, `fs-6`, `fw-bold`, `text-body-secondary`).

## Jarak, bentuk, kedalaman

- Jarak: kelipatan 4 px (`--jarak-1` sampai `--jarak-8`, 0,25 sampai 4 rem). Lebar isi maksimal 70 rem.
- Radius: 6 px untuk tombol dan kolom isian, 12 px untuk kartu dan gambar.
- Bayangan: satu saja (`--bayangan`), hanya untuk kartu yang perlu terangkat.
- Motif: pita bergaris di bawah header dan di atas footer, terinspirasi garis kain sasirangan. Bukan tiruan motif tertentu.

## Komponen

- Tombol: utama (isi pandan), garis (hanya batas pandan). Tinggi minimal 44 px. Hover menggelapkan, fokus memakai kontur 3 px pandan tua.
- Tautan: warna pandan, tetap bergaris bawah di dalam paragraf.
- Navigasi: halaman aktif ditandai atribut `aria-current="page"`, gayanya mengikuti atribut itu (garis kuning telur).
- Kartu: latar kertas, radius sedang, satu bayangan. Di dashboard tinggi kartu disamakan dengan `h-100`.
- Formulir: setiap input punya label yang terlihat. Pesan galat memakai `--warna-galat` dan ikon atau teks, tidak hanya warna.
- Footer: tiga kolom di layar lebar, satu kolom di ponsel. Berisi tautan Admin.

## Gambar dan ikon

- Foto wadai hasil jepretan sendiri atau berlisensi bebas. Sumber dicatat di README.md.
- Logo: `assets/img/logo.svg`, berupa banner 2:1 dengan latar hijau tua. Di header dan navbar tampil kecil (96 x 48 px dan 64 x 32 px) sebagai penanda, nama usaha tetap ditulis sebagai teks karena tulisan di banner tidak terbaca pada ukuran itu. Ukuran penuh cocok untuk hero Beranda.
- Ikon dashboard: Bootstrap Icons.
- Gambar maksimal sekitar 300 KB, format WebP atau JPEG, dengan atribut `width` dan `height`.
