// Halaman Pesanan (C). Memakai DAFTAR_PESANAN dan DAFTAR_PRODUK dari data.js
const $ = (pilih) => document.querySelector(pilih);
const KUNCI = 'pesananWadai';
const WARNA_STATUS = { Menunggu: 'text-bg-warning', Diproses: 'text-bg-info', Dikirim: 'text-bg-secondary', Selesai: 'text-bg-success' };
const cari = $('#cari'), filter = $('#filter'), tbody = $('#tabelPesanan tbody');
const modalTambah = $('#modal-tambah'), modalHapus = $('#modal-hapus'), form = $('#form-tambah');
let pesanan = DAFTAR_PESANAN;
let urut = { kolom: 'kode', arah: 1 };
let kodeDipilih;

try { // D12: ambil data tersimpan
  const simpanan = JSON.parse(localStorage.getItem(KUNCI));
  if (Array.isArray(simpanan)) pesanan = simpanan;
} catch (galat) { console.warn('Data tersimpan tidak bisa dibaca', galat); }

function simpan() {
  try { localStorage.setItem(KUNCI, JSON.stringify(pesanan)); }
  catch (galat) { console.warn('Data tidak bisa disimpan', galat); }
}

function tampilkan() {
  const kata = cari.value.trim().toLowerCase();
  const { kolom, arah } = urut;
  const data = pesanan
    .filter((p) => (!filter.value || p.status === filter.value) &&
      Object.values(p).join(' ').toLowerCase().includes(kata))
    .sort((a, b) => arah * String(a[kolom]).localeCompare(String(b[kolom]), 'id', { numeric: true }));
  tbody.replaceChildren(...data.map((p) => {
    const baris = document.createElement('tr');
    [p.kode, p.pelanggan, p.produk, p.jumlah, 'Rp' + p.total.toLocaleString('id-ID'), p.tanggalAmbil, p.status].forEach((isi, i) => {
      const sel = baris.insertCell();
      const wadah = i === 6 ? sel.appendChild(document.createElement('span')) : sel;
      if (i === 6) wadah.className = 'badge ' + WARNA_STATUS[p.status];
      wadah.textContent = isi; // aman dari sisipan HTML
    });
    const tombol = baris.insertCell().appendChild(document.createElement('button'));
    tombol.type = 'button';
    tombol.textContent = 'Hapus';
    tombol.className = 'btn btn-sm btn-outline-danger';
    tombol.dataset.bsToggle = 'modal';
    tombol.dataset.bsTarget = '#modal-hapus';
    baris.dataset.kode = p.kode;
    tombol.setAttribute('aria-label', `Hapus pesanan ${p.kode}`);
    return baris;
  }));
  $('#hasil').textContent = `${data.length} pesanan ditemukan`;
  $('#notif').textContent = pesanan.filter((p) => p.status === 'Menunggu').length;
  document.querySelectorAll('[data-urut]').forEach((t) => {
    const nilai = t.dataset.urut === kolom ? (arah === 1 ? 'ascending' : 'descending') : 'none';
    t.parentElement.setAttribute('aria-sort', nilai);
  });
}

function toast(pesan) {
  $('#toast-isi').textContent = pesan;
  bootstrap.Toast.getOrCreateInstance('#toast').show();
}

DAFTAR_PRODUK.forEach((p) => form.elements.produk.add(new Option(p.nama)));
cari.addEventListener('input', tampilkan);
filter.addEventListener('change', tampilkan);
document.querySelectorAll('[data-urut]').forEach((t) => t.addEventListener('click', () => {
  urut = { kolom: t.dataset.urut, arah: urut.kolom === t.dataset.urut ? -urut.arah : 1 };
  tampilkan();
}));
modalTambah.addEventListener('show.bs.modal', () => {
  form.reset();
  $('#ganda').hidden = true;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const isi = Object.fromEntries(new FormData(form));
  isi.pelanggan = isi.pelanggan.trim();
  if (!isi.pelanggan) return form.elements.pelanggan.focus();
  const ganda = pesanan.some((p) => p.pelanggan.toLowerCase() === isi.pelanggan.toLowerCase() &&
    p.produk === isi.produk && p.tanggalAmbil === isi.tanggalAmbil);
  $('#ganda').hidden = !ganda;
  if (ganda) return;
  const nomor = Math.max(0, ...pesanan.map((p) => Number(p.kode.slice(3)))) + 1;
  const harga = DAFTAR_PRODUK.find((p) => p.nama === isi.produk).harga;
  const jumlah = Number(isi.jumlah);
  pesanan.push({ ...isi, kode: 'DW-' + String(nomor).padStart(3, '0'), jumlah, total: jumlah * harga });
  simpan(); tampilkan(); bootstrap.Modal.getOrCreateInstance(modalTambah).hide(); toast('Pesanan ditambahkan.');
});

modalHapus.addEventListener('show.bs.modal', (event) => {
  kodeDipilih = event.relatedTarget.closest('tr').dataset.kode; // tombol pembuka modal
  $('#teks-hapus').textContent = `Pesanan ${kodeDipilih} akan dihapus.`;
});
$('#ya-hapus').addEventListener('click', () => {
  pesanan = pesanan.filter((p) => p.kode !== kodeDipilih);
  simpan(); tampilkan(); toast('Pesanan dihapus.');
  modalHapus.addEventListener('hidden.bs.modal', () => $('#buka-tambah').focus(), { once: true });
  bootstrap.Modal.getOrCreateInstance(modalHapus).hide();
});
tampilkan();
