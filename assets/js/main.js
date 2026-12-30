/* ==========================================================================
   main.js - JavaScript bersama website statis (tanpa framework)
   Semua interaksi memakai addEventListener, tidak ada onclick di HTML (S10).
   Setiap anggota menambah fungsinya sendiri di bagian "Interaksi per halaman".
   ========================================================================== */

/* Tanda bahwa JavaScript aktif. CSS memakai kelas ini untuk menyembunyikan menu
   ponsel hanya bila tombolnya benar-benar bisa bekerja. */
document.documentElement.classList.add('js');

/* ---------- Kerangka bersama ---------- */

// W2 (A): tombol menu di ponsel
function aturMenuPonsel() {
  const tombol = document.querySelector('.menu-tombol');
  const menu = document.querySelector('#menu-utama');
  if (!tombol || !menu) return;

  function setBuka(buka) {
    menu.classList.toggle('nav--buka', buka);
    tombol.setAttribute('aria-expanded', String(buka));
  }

  tombol.addEventListener('click', () => {
    setBuka(tombol.getAttribute('aria-expanded') !== 'true');
  });

  // Esc menutup menu dan mengembalikan fokus ke tombol
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && tombol.getAttribute('aria-expanded') === 'true') {
      setBuka(false);
      tombol.focus();
    }
  });

  // Saat layar melebar ke tampilan desktop, status menu dikembalikan
  window.matchMedia('(min-width: 48em)').addEventListener('change', (event) => {
    if (event.matches) setBuka(false);
  });
}

/* ---------- Interaksi per halaman ---------- */
// B: tab di tentang.html (W9b)
function aturTab() {
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  if (tabs.length === 0) return;

  function pilihTab(tabAktif) {
    tabs.forEach((tab) => {
      const aktif = tab === tabAktif;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));

      tab.setAttribute('aria-selected', String(aktif));
      tab.tabIndex = aktif ? 0 : -1;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.hidden = !aktif;
    });
  }

  tabs.forEach((tab, urutan) => {
    tab.addEventListener('click', () => pilihTab(tab));

    tab.addEventListener('keydown', (event) => {
      let tujuan;
      if (event.key === 'ArrowRight') tujuan = (urutan + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') tujuan = (urutan - 1 + tabs.length) % tabs.length;
      else return;

      event.preventDefault();
      tabs[tujuan].focus();
      pilihTab(tabs[tujuan]);
    });
  });

  pilihTab(tabs[0]);
}
// D: filter dan pencarian di katalog.html (W15, W18)
function aturKatalog() {
  const cari = document.querySelector('#cari-wadai');
  const filter = document.querySelector('#filter-kategori');
  if (!cari || !filter) return;

  const kartu = document.querySelectorAll('.kisi-wadai > li');
  const info = document.querySelector('#info-katalog');

  function tampilkan() {
    const kata = cari.value.trim().toLowerCase();
    let jumlah = 0;

    kartu.forEach((li) => {
      const nama = li.querySelector('h3').textContent.toLowerCase();
      const cocok = nama.includes(kata) &&
        (!filter.value || li.dataset.kategori === filter.value);
      li.style.display = cocok ? '' : 'none';
      if (cocok) jumlah++;
    });

    info.textContent = jumlah
      ? `${jumlah} wadai ditampilkan.`
      : 'Wadai tidak ditemukan. Coba kata atau kategori lain.';
  }

  cari.addEventListener('input', tampilkan);
  filter.addEventListener('change', tampilkan);
  tampilkan();
}
function aturDetail() {
  const dialog = document.querySelector('#dialog-wadai');
  if (!dialog) return;
  const gambar = dialog.querySelector('#dialog-gambar');

  document.querySelectorAll('.kartu-wadai').forEach((kartu) => {
    const tombol = document.createElement('button');
    tombol.type = 'button';
    tombol.textContent = 'Lihat detail';
    kartu.append(tombol);

    tombol.addEventListener('click', () => {
      const foto = kartu.querySelector('img');
      dialog.querySelector('#dialog-nama').textContent = kartu.querySelector('h3').textContent;
      dialog.querySelector('#dialog-info').textContent = kartu.querySelector('p').textContent;

      // Sebagian kartu belum punya gambar
      gambar.hidden = !foto;
      if (foto) {
        gambar.src = foto.src;
        gambar.alt = foto.alt;
      }
      dialog.showModal();
    });
  });
}

// C: validasi formulir di kontak.html (W26)
function aturFormKontak() {
  const form = document.querySelector('#form-kontak');
  if (!form) return;
  form.noValidate = true; // pesan galat buatan sendiri; atribut required tetap ada
  const d = new Date();
  const hariIni = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  form.elements.tanggal.min = hariIni;
  const aturan = {
    nama: (v) => v.length >= 3 ? '' : 'Isi nama minimal 3 huruf.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Isi email yang benar, contoh nama@contoh.com.',
    telepon: (v) => /^(\+62|0)8\d{7,11}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Isi nomor HP, diawali 08 atau +628.',
    tanggal: (v) => !v ? 'Pilih tanggal ambil.' : v < hariIni ? 'Tanggal ambil tidak boleh sudah lewat.' : '',
    wadai: (v) => v ? '' : 'Pilih salah satu wadai.',
    jumlah: (v) => Number.isInteger(Number(v)) && v >= 1 && v <= 100 ? '' : 'Jumlah harus 1 sampai 100.',
  };
  function periksa(nama) {
    const input = form.elements[nama];
    const pesan = aturan[nama](input.value.trim());
    input.setAttribute('aria-invalid', String(Boolean(pesan)));
    document.querySelector(`#${nama}-galat`).textContent = pesan;
    return !pesan;
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const salah = Object.keys(aturan).filter((nama) => !periksa(nama));
    const hasil = document.querySelector('#hasil-kontak');
    hasil.textContent = '';
    if (salah.length) return form.elements[salah[0]].focus();
    hasil.textContent = `Terima kasih, ${form.elements.nama.value.trim()}. Pesanan tercatat (simulasi, tidak ada data terkirim).`;
    form.reset();
  });
}

/* ---------- Mulai ---------- */
document.addEventListener('DOMContentLoaded', () => {
  aturMenuPonsel();
  aturTab();
  aturFormKontak();
  aturKatalog();
  aturDetail();
});
