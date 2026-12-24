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
// C: validasi formulir di kontak.html (W26)

/* ---------- Mulai ---------- */
document.addEventListener('DOMContentLoaded', () => {
  aturMenuPonsel();
});

document.addEventListener('DOMContentLoaded', () => {
  aturMenuPonsel();
  aturTab();
});