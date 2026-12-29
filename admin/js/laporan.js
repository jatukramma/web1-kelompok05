/* Halaman Laporan (B): rekap dari data.js */
function tambahBaris(tbody, isiSel) {
  const baris = tbody.insertRow();
  isiSel.forEach((isi) => {
    baris.insertCell().textContent = isi;
  });
}

function isiRekapProduk() {
  const tbody = document.getElementById('rekapProduk');

  DAFTAR_PRODUK.forEach((produk) => {
    let jumlah = 0;
    let pendapatan = 0;

    DAFTAR_PESANAN.forEach((pesanan) => {
      if (pesanan.produk === produk.nama) {
        jumlah += pesanan.jumlah;
        pendapatan += pesanan.total;
      }
    });

    tambahBaris(tbody, [produk.nama, jumlah, 'Rp' + pendapatan.toLocaleString('id-ID')]);
  });
}

function isiRekapStatus() {
  const tbody = document.getElementById('rekapStatus');

  STATUS_PESANAN.forEach((status) => {
    const cocok = DAFTAR_PESANAN.filter((pesanan) => pesanan.status === status);
    tambahBaris(tbody, [status, cocok.length]);
  });
}

const STOK_BAHAN = [
  { nama: 'Tepung beras', jumlah: 12, minimum: 5, satuan: 'kg' },
  { nama: 'Santan', jumlah: 3, minimum: 5, satuan: 'liter' },
  { nama: 'Gula merah', jumlah: 8, minimum: 4, satuan: 'kg' },
  { nama: 'Telur', jumlah: 20, minimum: 30, satuan: 'butir' },
  { nama: 'Pisang', jumlah: 6, minimum: 3, satuan: 'sisir' }
];

function isiStok() {
  const tbody = document.getElementById('stokBahan');
  const menipis = [];

  STOK_BAHAN.forEach((bahan) => {
    const kurang = bahan.jumlah < bahan.minimum;
    if (kurang) menipis.push(bahan.nama);

    const label = document.createElement('span');
    label.className = kurang ? 'badge text-bg-danger' : 'badge text-bg-success';
    label.textContent = kurang ? 'Menipis' : 'Aman';

    const baris = tbody.insertRow();
    baris.insertCell().textContent = bahan.nama;
    baris.insertCell().textContent = bahan.jumlah + ' ' + bahan.satuan;
    baris.insertCell().appendChild(label);
  });

  const peringatan = document.getElementById('peringatanStok');
  peringatan.hidden = menipis.length === 0;
  peringatan.textContent = 'Stok menipis: ' + menipis.join(', ');
}

document.querySelector('.navbar .badge').textContent =
  DAFTAR_PESANAN.filter((pesanan) => pesanan.status === 'Menunggu').length;
isiStok();
isiRekapProduk();
isiRekapStatus();