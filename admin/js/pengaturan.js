/* Halaman Pengaturan (D): validasi, simpan, dan badge notifikasi */
const formUsaha = document.getElementById('formUsaha');
const alertGalat = document.getElementById('alertGalat');
const kolom = formUsaha.querySelectorAll('input, textarea');
const KUNCI = 'pengaturanUsaha';

// Tampilkan lagi isian yang pernah disimpan di browser ini
try {
  const tersimpan = JSON.parse(localStorage.getItem(KUNCI)) || {};
  kolom.forEach((el) => {
    if (tersimpan[el.id]) el.value = tersimpan[el.id];
  });
} catch (galat) {
  console.warn('Pengaturan tersimpan tidak bisa dibaca.', galat);
}

formUsaha.addEventListener('submit', (event) => {
  event.preventDefault();
  kolom.forEach((el) => {
    el.value = el.value.trim();
  });

  const valid = formUsaha.checkValidity();
  formUsaha.classList.add('was-validated');
  alertGalat.hidden = valid;
  if (!valid) return;

  const data = {};
  kolom.forEach((el) => {
    data[el.id] = el.value;
  });

  try {
    localStorage.setItem(KUNCI, JSON.stringify(data));
  } catch (galat) {
    alertGalat.textContent = 'Pengaturan gagal disimpan di browser ini.';
    alertGalat.hidden = false;
    return;
  }

  bootstrap.Toast.getOrCreateInstance(document.getElementById('toastSimpan')).show();

  const item = document.createElement('li');
  item.className = 'list-group-item';
  item.textContent = 'Pengaturan disimpan pukul ' + new Date().toLocaleTimeString('id-ID');
  document.getElementById('daftarAktivitas').prepend(item);
});

document.querySelector('.navbar .badge').textContent =
  DAFTAR_PESANAN.filter((pesanan) => pesanan.status === 'Menunggu').length;
