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
// D: filter dan pencarian di katalog.html (W15, W18)
// C: validasi formulir di kontak.html (W26)

/* ---------- Mulai ---------- */
document.addEventListener('DOMContentLoaded', () => {
  aturMenuPonsel();
});
