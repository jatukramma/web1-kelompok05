/* ==========================================================================
   data.js - Halaman Pesanan (admin/pesanan.html), pemilik: C
   Berisi data fiktif awal. Data boleh kembali ke kondisi awal saat halaman
   dimuat ulang (kecuali bonus localStorage dikerjakan).
   Nama pelanggan fiktif. Pesanan dianggap ganda bila pelanggan, produk, dan
   tanggalAmbil sama dengan baris lain (dipakai untuk alert, D9).
   Tulis logika pencarian, filter, modal, dan toast di bagian bawah file ini.
   ========================================================================== */

const STATUS_PESANAN = ['Menunggu', 'Diproses', 'Dikirim', 'Selesai'];

const DAFTAR_PRODUK = [
  { nama: 'Bingka kentang', harga: 35000, satuan: 'loyang' },
  { nama: 'Bingka barandam', harga: 25000, satuan: 'porsi' },
  { nama: 'Amparan tatak pisang', harga: 30000, satuan: 'loyang' },
  { nama: 'Sari muka', harga: 30000, satuan: 'loyang' },
  { nama: 'Kararaban', harga: 28000, satuan: 'loyang' },
  { nama: 'Putri selat', harga: 30000, satuan: 'loyang' },
  { nama: 'Kakoleh', harga: 15000, satuan: 'porsi' },
  { nama: 'Hintalu karuang', harga: 12000, satuan: 'porsi' },
  { nama: 'Wadai cincin', harga: 15000, satuan: '10 buah' },
  { nama: 'Gagatas', harga: 15000, satuan: '10 buah' },
  { nama: 'Apam Barabai', harga: 20000, satuan: '10 buah' },
  { nama: 'Lamang', harga: 35000, satuan: 'batang' },
];

const DAFTAR_PESANAN = [
  { kode: 'DW-001', pelanggan: 'Aulia', produk: 'Bingka kentang', jumlah: 2, total: 70000, tanggalAmbil: '2026-12-20', status: 'Selesai' },
  { kode: 'DW-002', pelanggan: 'Bima', produk: 'Amparan tatak pisang', jumlah: 1, total: 30000, tanggalAmbil: '2026-12-21', status: 'Selesai' },
  { kode: 'DW-003', pelanggan: 'Citra', produk: 'Wadai cincin', jumlah: 3, total: 45000, tanggalAmbil: '2026-12-22', status: 'Dikirim' },
  { kode: 'DW-004', pelanggan: 'Dimas', produk: 'Lamang', jumlah: 2, total: 70000, tanggalAmbil: '2026-12-22', status: 'Dikirim' },
  { kode: 'DW-005', pelanggan: 'Eka', produk: 'Hintalu karuang', jumlah: 4, total: 48000, tanggalAmbil: '2026-12-23', status: 'Diproses' },
  { kode: 'DW-006', pelanggan: 'Fajar', produk: 'Sari muka', jumlah: 1, total: 30000, tanggalAmbil: '2026-12-23', status: 'Diproses' },
  { kode: 'DW-007', pelanggan: 'Gita', produk: 'Kararaban', jumlah: 2, total: 56000, tanggalAmbil: '2026-12-24', status: 'Diproses' },
  { kode: 'DW-008', pelanggan: 'Hendra', produk: 'Putri selat', jumlah: 1, total: 30000, tanggalAmbil: '2026-12-24', status: 'Menunggu' },
  { kode: 'DW-009', pelanggan: 'Indah', produk: 'Apam Barabai', jumlah: 2, total: 40000, tanggalAmbil: '2026-12-26', status: 'Menunggu' },
  { kode: 'DW-010', pelanggan: 'Joko', produk: 'Bingka barandam', jumlah: 5, total: 125000, tanggalAmbil: '2026-12-26', status: 'Menunggu' },
  { kode: 'DW-011', pelanggan: 'Kirana', produk: 'Gagatas', jumlah: 2, total: 30000, tanggalAmbil: '2026-12-27', status: 'Menunggu' },
  { kode: 'DW-012', pelanggan: 'Lukman', produk: 'Kakoleh', jumlah: 6, total: 90000, tanggalAmbil: '2026-12-28', status: 'Menunggu' },
];

/* ---------- Logika halaman Pesanan (C) ---------- */
