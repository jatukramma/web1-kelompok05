/* ==========================================================================
   ringkasan.js - Halaman Ringkasan (admin/index.html), pemilik: A
   Mengisi kartu statistik, daftar pesanan terbaru, dan grafik SVG dari array
   DAFTAR_PESANAN di data.js (dimuat lebih dulu). Semua teks dari data ditulis
   dengan textContent.
   ========================================================================== */
(function () {
  'use strict';

  // Berhenti diam-diam bila data.js tidak termuat
  if (typeof DAFTAR_PESANAN === 'undefined') return;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const KELAS_STATUS = {
    Menunggu: 'text-bg-warning',
    Diproses: 'text-bg-info',
    Dikirim: 'text-bg-primary',
    Selesai: 'text-bg-success'
  };

  const rupiah = (angka) => 'Rp' + angka.toLocaleString('id-ID');
  const tanggal = (iso) =>
    new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  const isi = (id, teks) => { document.getElementById(id).textContent = teks; };

  // D1: kartu statistik
  function isiKartu() {
    const menunggu = DAFTAR_PESANAN.filter((p) => p.status === 'Menunggu');
    const pendapatan = DAFTAR_PESANAN
      .filter((p) => p.status === 'Dikirim' || p.status === 'Selesai')
      .reduce((jumlah, p) => jumlah + p.total, 0);
    const aktif = DAFTAR_PESANAN
      .filter((p) => p.status !== 'Selesai')
      .sort((a, b) => a.tanggalAmbil.localeCompare(b.tanggalAmbil));

    isi('stat-total', DAFTAR_PESANAN.length);
    isi('stat-menunggu', menunggu.length);
    isi('stat-pendapatan', rupiah(pendapatan));

    if (aktif.length === 0) {
      isi('stat-terdekat', '-');
      return;
    }
    const tgl = aktif[0].tanggalAmbil;
    isi('stat-terdekat', tanggal(tgl));
    isi('stat-terdekat-ket', aktif.filter((p) => p.tanggalAmbil === tgl).length + ' pesanan diambil pada tanggal ini');
  }

  // D1: list group pesanan terbaru (5 data terakhir)
  function isiDaftarTerbaru() {
    const daftar = document.getElementById('daftar-terbaru');
    DAFTAR_PESANAN.slice(-5).reverse().forEach((p) => {
      const item = document.createElement('li');
      item.className = 'list-group-item d-flex justify-content-between align-items-start gap-2';

      const kiri = document.createElement('div');
      const nama = document.createElement('div');
      nama.className = 'fw-semibold';
      nama.textContent = p.pelanggan + ' (' + p.kode + ')';
      const rinci = document.createElement('div');
      rinci.className = 'small text-body-secondary';
      rinci.textContent = p.jumlah + ' x ' + p.produk + ', ambil ' + tanggal(p.tanggalAmbil);
      kiri.append(nama, rinci);

      const lencana = document.createElement('span');
      lencana.className = 'badge ' + (KELAS_STATUS[p.status] || 'text-bg-secondary');
      lencana.textContent = p.status;

      item.append(kiri, lencana);
      daftar.append(item);
    });
  }

  // D2 (bonus): grafik batang SVG dan tabel alternatif
  function gambarGrafik() {
    const hitung = {};
    DAFTAR_PESANAN.forEach((p) => { hitung[p.produk] = (hitung[p.produk] || 0) + p.jumlah; });
    const urut = Object.entries(hitung).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const maks = urut[0][1];

    const tabel = document.getElementById('tabel-produk');
    urut.forEach(([nama, jumlah]) => {
      const baris = document.createElement('tr');
      const sel1 = document.createElement('td');
      const sel2 = document.createElement('td');
      sel1.textContent = nama;
      sel2.textContent = jumlah;
      sel2.className = 'text-end';
      baris.append(sel1, sel2);
      tabel.append(baris);
    });

    const lebar = 560;
    const tinggiBaris = 36;
    const kiri = 150;
    const tinggi = urut.length * tinggiBaris + 8;
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + lebar + ' ' + tinggi);
    svg.setAttribute('class', 'grafik-batang');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Grafik batang jumlah pesanan per produk. Datanya ada di tabel di bawah grafik.');

    urut.forEach(([nama, jumlah], i) => {
      const y = i * tinggiBaris + 4;
      const label = document.createElementNS(SVG_NS, 'text');
      label.setAttribute('x', kiri - 8);
      label.setAttribute('y', y + 20);
      label.setAttribute('text-anchor', 'end');
      label.setAttribute('class', 'grafik-label');
      label.textContent = nama;

      const panjang = Math.max(4, ((lebar - kiri - 40) * jumlah) / maks);
      const batang = document.createElementNS(SVG_NS, 'rect');
      batang.setAttribute('x', kiri);
      batang.setAttribute('y', y + 4);
      batang.setAttribute('width', panjang);
      batang.setAttribute('height', 22);
      batang.setAttribute('rx', 3);
      batang.setAttribute('class', 'grafik-batang__isi');

      const nilai = document.createElementNS(SVG_NS, 'text');
      nilai.setAttribute('x', kiri + panjang + 6);
      nilai.setAttribute('y', y + 20);
      nilai.setAttribute('class', 'grafik-label');
      nilai.textContent = jumlah;

      svg.append(label, batang, nilai);
    });
    document.getElementById('grafik-produk').append(svg);
  }

  document.addEventListener('DOMContentLoaded', () => {
    isiKartu();
    isiDaftarTerbaru();
    gambarGrafik();
  });
})();
