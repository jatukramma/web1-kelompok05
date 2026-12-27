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

isiRekapProduk();
isiRekapStatus();