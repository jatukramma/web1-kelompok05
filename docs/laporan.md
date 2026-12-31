# Laporan Tugas Akhir Pemrograman Web 1: Dapur Wadai Banua

Kelompok 05. Proyek: 1001 Macam Dessert Kalimantan Selatan.

## 1. Pendahuluan

Proyek ini mengambil tema UMKM lokal dengan nama 1001 Macam Dessert Kalimantan Selatan. Organisasi fiktif yang kami buat adalah Dapur Wadai Banua, usaha yang menjual wadai atau kue khas Banjar. Nama "1001 Macam" dipakai sebagai nama merek, bukan jumlah produk.

Pengunjung website adalah mahasiswa, keluarga, dan wisatawan yang ingin mengenal wadai Banjar. Mereka perlu melihat jenis wadai, harganya, dan cara memesan.

Pengguna dashboard adalah pemilik dan admin usaha. Mereka perlu mencatat pesanan, memantau stok, dan melihat status pesanan.

Tujuan situs ini adalah memperkenalkan wadai khas Banjar lewat website yang mudah dibuka dari ponsel maupun laptop, sekaligus menyediakan dashboard untuk mengelola usaha. Proyek ini hanya antarmuka, sehingga seluruh data bersifat fiktif dan tidak dikirim ke server.

## 2. Perancangan

### a. Peta situs

![Peta situs: website statis (Beranda, Tentang, Katalog, Kontak) dan dashboard admin (Ringkasan, Pesanan, Laporan, Pengaturan) saling terhubung lewat tautan Admin dan Lihat website](gambar/peta-situs.png)

### b. Wireframe

#### 1) Website

![Wireframe Beranda pada lebar 375 px dan 1280 px](gambar/wireframe-website.png)

#### 2) Dashboard

![Wireframe halaman Pesanan dashboard pada lebar 375 px dan 1280 px](gambar/wireframe-dashboard.png)

### c. Palet warna dan font

#### 1) Warna

| Warna | Code | Peran | Implementasi |
| --- | --- | --- | --- |
| warna pandan | #2F6B3A | Aksi utama dan tautan | Tombol, Tautan, bs-primary, Dashboard |
| pandan tua | #1F4A28 | Hover, Judul, Latar footer | Judul, Halaman, Footer |
| gula | #8A4B24 | Aksen teks | Harga, Label kecil |
| telur | #F2B93B | Sorotan non-teks | Garis menu aktif, Lencana. Bukan untuk teks di latar terang |
| santan | #FFF8EA | Latar halaman | Body |
| kertas | #FFFFFF | Kartu dan kolom isian | Kartu, Input |
| teks | #2B211C | Teks isi | Semua paragraf |
| teks redup | #6B5B4E | Teks pendukung | Keterangan, Caption |
| garis | #E3D6BC | Garis dan batas | Border, Pemisah |
| galat | #A3281F | Pesan galat | Validasi formulir |

#### 2) Font

| Peran | Font | Catatan |
| --- | --- | --- |
| Judul | Playfair Display | Cadangan Georgia, serif |
| Isi | Nunito 400, 600, 700 | Cadangan system-ui, sans-serif |

### d. Struktur data dashboard

| Kolom | Tipe | Contoh | Keterangan |
| --- | --- | --- | --- |
| Kode | teks | DW-001 | Dibuat otomatis, berurutan |
| Pelanggan | teks | Aulia | Nama fiktif |
| Produk | teks | Bingka Kentang | Salah satu dari 12 produk katalog |
| Jumlah | angka | 2 | Satuan mengikuti produk |
| Total | angka | 70000 | Harga satuan dikali jumlah, dalam rupiah |
| Tanggal ambil | tanggal | 2026-12-20 | Format tahun-bulan-hari |
| Status | teks | Menunggu | Lihat nilai di bawah |

## 3. Implementasi website statis

### a. Halaman Beranda

Halaman Beranda adalah halaman pertama pengunjung. Isinya bagian pembuka dengan tombol ke Katalog, tiga wadai unggulan, langkah cara memesan, dan testimoni berlabel ilustrasi.

1. **Struktur.** Halaman memakai header, nav, main, dan footer. Ada satu h1, dan tiap bagian berupa section berjudul h2.
2. **Gambar.** Tiga wadai unggulan memakai figure, figcaption, dan alt yang menjelaskan bentuk serta warnanya.
3. **Interaksi.** Di layar ponsel, tombol Menu membuka dan menutup navigasi. Potongan kode intinya:

   ```js
   function setBuka(buka) {
     menu.classList.toggle('nav--buka', buka);
     tombol.setAttribute('aria-expanded', String(buka));
   }
   ```

4. **Tampilan.** Wadai unggulan dan langkah pemesanan menyesuaikan jumlah kolom dengan lebar layar.

| Lebar 375 px | Lebar 1280 px |
| --- | --- |
| ![Halaman Beranda 375 px](gambar/beranda-375.png) | ![Halaman Beranda 1280 px](gambar/beranda-1280.png) |

*Gambar 1. Halaman Beranda pada lebar 375 px (kiri) dan 1280 px (kanan)*

### b. Halaman Tentang

Halaman Tentang memperkenalkan Dapur Wadai Banua lewat cerita usaha, nilai, proses pembuatan, dan tradisi wadai Banjar.

1. **Struktur.** Halaman memakai header, nav, main, dan footer. Ada satu h1, dan tiap topik dibungkus section berjudul h2.
2. **Gambar.** Foto menuang adonan dipasang dengan figure, figcaption, dan alt. Formatnya WebP, sekitar 20 KB.
3. **Interaksi.** Cerita, Nilai, dan Proses ditampilkan sebagai tab yang bisa dipakai dengan klik maupun tombol panah. Potongan kode intinya:

   ```js
   tabs.forEach((tab) => {
     const aktif = tab === tabAktif;
     const panel =
       document.getElementById(tab.getAttribute('aria-controls'));
     tab.setAttribute('aria-selected', String(aktif));
     tab.tabIndex = aktif ? 0 : -1;
     panel.hidden = !aktif;
   });
   ```

4. **Tampilan.** Warna dan jarak diambil dari variabel CSS di `:root`. Lebar foto mengikuti layar.

| Lebar 375 px | Lebar 1280 px |
| --- | --- |
| ![Halaman Tentang 375 px](gambar/tentang-375.png) | ![Halaman Tentang 1280 px](gambar/tentang-1280.png) |

*Gambar 2. Halaman Tentang pada lebar 375 px (kiri) dan 1280 px (kanan)*

### c. Halaman Kontak

Halaman Kontak dipakai pelanggan untuk memesan wadai lewat formulir. Formulir ini berupa simulasi, sehingga tidak ada data yang dikirim.

1. **Struktur.** Halaman memakai header, nav, main, dan footer. Ada satu h1, dan formulir berada di dalam main.
2. **Formulir.** Isiannya nama, email, nomor telepon, tanggal ambil, pilihan wadai, jumlah, dan catatan. Setiap isian punya label. Semuanya wajib diisi, kecuali catatan.
3. **Interaksi.** Saat tombol Kirim pesanan ditekan, JavaScript memeriksa tiap isian. Jika ada yang salah, pesan galat muncul dan kursor pindah ke isian salah yang pertama. Jika benar, muncul ucapan terima kasih. Potongan kode intinya:

   ```js
   function periksa(nama) {
     const input = form.elements[nama];
     const pesan = aturan[nama](input.value.trim());
     input.setAttribute('aria-invalid', String(Boolean(pesan)));
     document.querySelector(`#${nama}-galat`).textContent = pesan;
     return !pesan;
   }
   ```

4. **Tampilan.** Warna dan jarak diambil dari variabel CSS di `:root`. Lebar formulir mengikuti layar.

| Lebar 375 px | Lebar 1280 px |
| --- | --- |
| ![Halaman Kontak 375 px](gambar/kontak-375.png) | ![Halaman Kontak 1280 px](gambar/kontak-1280.png) |

*Gambar 3. Halaman Kontak pada lebar 375 px (kiri) dan 1280 px (kanan)*

### d. Halaman Katalog

Halaman Katalog menampilkan 12 wadai khas Banjar beserta kategori dan harganya, sehingga pengunjung bisa mencari, menyaring, dan melihat detail wadai.

1. **Struktur.** Halaman memakai header, nav, main, dan footer. Ada satu h1, daftar kartu wadai dengan judul h3, dan section Tabel harga berjudul h2.
2. **Gambar.** Enam kartu memakai foto berformat WebP dengan atribut alt yang menjelaskan bentuk dan warna wadai, serta width dan height.
3. **Tabel.** Harga 12 wadai disajikan dalam tabel dengan caption, thead, dan atribut scope.
4. **Interaksi.** Pengunjung bisa menyaring wadai menurut kategori dan mencari berdasarkan nama. Keduanya bekerja bersamaan. Tombol "Lihat detail" membuka elemen dialog. Potongan kode intinya:

   ```js
   const cocok = nama.includes(kata) &&
     (!filter.value || li.dataset.kategori === filter.value);
   li.style.display = cocok ? '' : 'none';
   if (cocok) jumlah++;
   ```

| Lebar 375 px | Lebar 1280 px |
| --- | --- |
| ![Halaman Katalog 375 px](gambar/katalog-375.png) | ![Halaman Katalog 1280 px](gambar/katalog-1280.png) |

*Gambar 4. Halaman Katalog pada lebar 375 px (kiri) dan 1280 px (kanan)*

## 4. Implementasi dashboard

### a. Halaman Ringkasan

Halaman Ringkasan menampilkan empat kartu statistik, lima pesanan terbaru, dan grafik wadai terlaris.

1. **Kartu dan daftar.** Kartu menampilkan total pesanan, pesanan menunggu, pendapatan, dan pengambilan terdekat. Pesanan terbaru disusun dalam list group.
2. **Pengisian data.** `ringkasan.js` menghitung semuanya dari `data.js`. Pendapatan hanya menghitung pesanan berstatus Dikirim dan Selesai. Potongan kode intinya:

   ```js
   const pendapatan = DAFTAR_PESANAN
     .filter((p) => p.status === 'Dikirim' || p.status === 'Selesai')
     .reduce((jumlah, p) => jumlah + p.total, 0);
   ```

3. **Grafik.** Grafik batang dibuat dengan SVG tanpa pustaka, disertai tabel sebagai alternatif.

| Lebar 375 px | Lebar 1280 px |
| --- | --- |
| ![Halaman Ringkasan 375 px](gambar/ringkasan-375.png) | ![Halaman Ringkasan 1280 px](gambar/ringkasan-1280.png) |

*Gambar 5. Halaman Ringkasan pada lebar 375 px (kiri) dan 1280 px (kanan)*

### b. Halaman Pesanan

Halaman Pesanan menampilkan daftar pesanan wadai. Admin bisa mencari, menyaring, mengurutkan, menambah, dan menghapus pesanan.

1. **Tabel.** Tabel memakai caption, `scope="col"`, dan table-responsive. Status pesanan ditulis sebagai badge berwarna: Menunggu, Diproses, Dikirim, atau Selesai.
2. **Pencarian dan filter.** Hasil langsung berubah saat admin mengetik atau memilih status. Jumlah pesanan yang ditemukan ditampilkan lewat aria-live. Judul kolom bisa diklik untuk mengurutkan.
3. **Tambah dan hapus.** Keduanya memakai modal. Pada modal hapus, `relatedTarget` dipakai untuk mengetahui baris yang dipilih. Pesanan ganda (pelanggan, produk, dan tanggal ambil sama) ditolak dengan alert. Setelah berhasil, muncul toast.
4. **Pengisian data.** `pesanan.js` membaca data awal dari `data.js`, lalu menyimpan perubahan di localStorage. Potongan kode intinya:

   ```js
   modalHapus.addEventListener('show.bs.modal', (event) => {
     kodeDipilih = event.relatedTarget.closest('tr').dataset.kode;
     $('#teks-hapus').textContent = `Pesanan ${kodeDipilih} akan dihapus.`;
   });
   ```

| Lebar 375 px | Lebar 1280 px |
| --- | --- |
| ![Halaman Pesanan 375 px](gambar/pesanan-375.png) | ![Halaman Pesanan 1280 px](gambar/pesanan-1280.png) |

*Gambar 6. Halaman Pesanan pada lebar 375 px (kiri) dan 1280 px (kanan)*

### c. Halaman Laporan

Halaman Laporan menampilkan rekap pendapatan per produk, jumlah pesanan per status, dan stok bahan.

1. **Tabel.** Tiap tabel memakai caption, `scope="col"`, dan table-responsive. Status stok ditulis sebagai badge bertulisan "Aman" atau "Menipis", disertai alert bila ada stok yang menipis.
2. **Pengisian data.** `laporan.js` membaca data pesanan dari `data.js`. Pendapatan dihitung dari semua status pesanan. Data stok berupa contoh di `laporan.js`. Potongan kode intinya:

   ```js
   function tambahBaris(tbody, isiSel) {
     const baris = tbody.insertRow();
     isiSel.forEach((isi) => {
       baris.insertCell().textContent = isi;
     });
   }
   ```

| Lebar 375 px | Lebar 1280 px |
| --- | --- |
| ![Halaman Laporan 375 px](gambar/laporan-375.png) | ![Halaman Laporan 1280 px](gambar/laporan-1280.png) |

*Gambar 7. Halaman Laporan pada lebar 375 px (kiri) dan 1280 px (kanan)*

### d. Halaman Pengaturan

Halaman Pengaturan adalah bagian dashboard admin untuk melihat profil admin, mengubah data usaha, dan melihat aktivitas terakhir.

1. **Struktur.** Halaman memakai navbar, sidebar, dan main. Isinya kartu profil, daftar aktivitas terakhir, dan formulir pengaturan usaha yang tersusun dengan grid Bootstrap.
2. **Formulir.** Ada isian nama usaha, email, nomor WhatsApp, dan alamat. Semua wajib diisi, dan tiap kolom punya label serta pesan galat.
3. **Interaksi.** Jika isian salah, muncul alert dan pesan merah. Jika benar, data disimpan di localStorage, toast muncul, dan aktivitas terakhir bertambah. Potongan kode intinya:

   ```js
   const valid = formUsaha.checkValidity();
   formUsaha.classList.add('was-validated');
   alertGalat.hidden = valid;
   if (!valid) return;
   ```

| Lebar 375 px | Lebar 1280 px |
| --- | --- |
| ![Halaman Pengaturan 375 px](gambar/pengaturan-375.png) | ![Halaman Pengaturan 1280 px](gambar/pengaturan-1280.png) |

*Gambar 8. Halaman Pengaturan pada lebar 375 px (kiri) dan 1280 px (kanan)*

## 5. Pengujian

Diuji pada kode cabang `main` tanggal 31 Desember 2026.

| Pengujian | Hasil |
| --- | --- |
| Validator HTML (Nu HTML Checker), 8 halaman | 3 error: dua tag `</figcaption>` tanpa pembuka di `index.html`, satu `method="dialog"` di `katalog.html` |
| Console, 8 halaman | Tidak ada error |
| Lebar 375, 768, dan 1280 px | Tidak ada gulir horizontal |
| Lighthouse mobile Beranda (Performance, Accessibility) | [isi skor] |
| Lighthouse mobile Ringkasan (Performance, Accessibility) | [isi skor] |
| Alur dashboard dengan keyboard | [isi hasil uji] |

## 6. Pembagian kerja

| ID | Nama | NPM | Halaman dan Fitur | Jumlah commit | Pull request utama |
| --- | --- | --- | --- | --- | --- |
| A | MUHAMMAD FAJERI RAMADHAN | 2510010492 | Beranda, Ringkasan | 21 | - |
| B | ALFAYET ROMDONI | 2510010275 | Tentang (tab), Laporan, gaya foto | 12 | #1, #4, #9 |
| C | AMANDA CASQIA | 2510010398 | Kontak, Pesanan | 9 | #6, #7 |
| D | ANDIKA EGA FERRIANDI | 2510010117 | Katalog, Pengaturan | 9 | #8, #10 |

## 7. Refleksi individu

### a. Anggota A

Yang saya kerjakan adalah beranda pada website dan ringkasan pada dashboard, serta kerangka program agar tim mudah untuk mengerjakannya, dan hasil warna atau tampilan tetap konsisten, selama pengerjaan saya dibantu AI (Claude dan ChatGPT) yang dilengkapi dengan skill bawaan, agar hasilnya maksimal, setiap program yang saya minta selesai, saya selalu mengeceknya secara pribadi dan tim, dan mencari apa yang kurang dari tampilan program tersebut, terutama pada bagian kerangka, karena dipakai bersama, dan agar hasil tetap konsisten.

### b. Anggota B

Saya mengerjakan halaman Tentang, termasuk tab dan gaya fotonya, serta halaman Laporan. Kodenya banyak dibantu Claude, tapi saya sendiri yang memasang dan mengujinya. Kesulitan saya ada di bagian Git, saya awalnya sempat bingung karena halaman saya terlihat kosong, ternyata saya ada di cabang lain. File catatan AI juga sempat konflik dan terhapus. Semenjak itu saya cek cabang dulu sebelum mulai kerja, dan hasil gabungan saya periksa dulu sebelum di-merge. Saya jadi paham bahwa kerja sama tim itu bukan cuma soal kerja bareng bareng gitu aja, tapi kerja sama tim itu adalah saling mengecek dan saling komunikasi supaya pekerjaan tidak saling menimpa dan lancar.

### c. Anggota C

Saya mengerjakan halaman Kontak dan Pesanan. Sebelum mulai, saya meminta penjelasan dari Claude, lalu mendiskusikan bagian yang sulit dengan teman. Hasilnya saya coba di Live Server sebelum commit. Kesulitan utama saya ada di Git, terutama saat file catatan AI konflik ketika main digabungkan ke cabang Pesanan. Saya mengatasinya dengan memeriksa dan merapikan barisnya, lalu commit dan push. Dari situ saya belajar bahwa kerja tim juga berarti menjaga agar pekerjaan kita tidak menimpa pekerjaan teman.

### d. Anggota D

Saya mengerjakan halaman Katalog dan Pengaturan. Di Katalog saya belajar menggunakan data-kategori untuk membuat filter yang bekerja bersama pencarian, serta menampilkan detail wadai dengan elemen dialog. Di Pengaturan saya belajar tentang validasi formulir, alert, toast, dan localStorage.

Kendala saya paling banyak ada di Git. Commit halaman Pengaturan sempat masuk ke branch laporan stok, dan file pengaturan.js belum ada di folder proyek. Dari situ saya belajar memeriksa nama branch dan git status sebelum commit.

Saya memakai bantuan AI untuk membuat kode dan memahami langkah Git. Ke depan, saya ingin lebih memahami setiap baris kodenya dan mencobanya sendiri sebelum commit. Fitur yang masih perlu saya selesaikan adalah video dengan takarir (W16).

## 8. Penggunaan alat bantu AI

### a. Anggota A

Menggunakan AI (Claude dan ChatGPT) yang dilengkapi dengan skill dan plugin serta saling terhubung satu sama lain, untuk membuat tampilan, gaya, warna, dan lain sebagainya, agar tetap konsisten, karena digunakan bersama (kerangka). Rincian pertanyaan dan perubahannya ada di `docs/catatan-ai.md`.

### b. Anggota B

Memakai Claude untuk konten dan tab halaman Tentang, konversi foto, gaya foto, tabel rekap dan stok di halaman Laporan, serta draf dan penyusunan laporan ini, termasuk tangkapan layar Beranda dan Ringkasan serta pengujian otomatis. Rincian pertanyaan dan perubahannya ada di `docs/catatan-ai.md`.

### c. Anggota C

Memakai Claude untuk memahami bagian pengerjaannya, membantu kode halaman Kontak dan Pesanan, serta menyusun draf bagian laporan ini. Kodenya dilanjutkan, dicoba di Live Server, lalu di-commit. Dari proses itu Anggota C belajar membuat cabang dan pull request. Rincian pertanyaan dan perubahannya ada di `docs/catatan-ai.md`.

### d. Anggota D

Dalam mengerjakan tugas ini, menggunakan Claude untuk memahami ketentuan tugas, mendapat panduan Git, dan mencari penyebab error. Claude juga mencari solusi untuk permasalahan pada kode HTML 12 kartu wadai, kode HTML dan CSS tabel harga, serta membantu menyiapkan gambar (ilustrasi, pemotongan, konversi ke WebP, dan teks alt). Contoh pertanyaan yang saya ajukan: "Bagaimana cara mengerjakan W17?" dan "Bagaimana menambahkan foto di katalog?" Rincian pertanyaan dan perubahannya ada di `docs/catatan-ai.md`.

## 9. Daftar pustaka dan sumber aset

1. Bootstrap 5.3 Documentation, <https://getbootstrap.com/docs/5.3/> (MIT).
2. Bootstrap Icons, <https://icons.getbootstrap.com> (MIT).
3. MDN Web Docs, HTML, CSS, dan DOM, <https://developer.mozilla.org>.
4. Font Nunito dan Playfair Display, Google Fonts (SIL OFL).
5. Foto `dapur.webp`: Theo Crazzolara, <https://unsplash.com/photos/aTGK0ptD5no>, Unsplash License.
6. Logo (`logo.svg`): [isi pembuat dan alat yang dipakai].
7. Foto wadai di Katalog: [isi sumber dan lisensi tiap foto].
