# Panduan kerja tim

## Untuk A (sekali di awal)

1. Buat repositori publik `web1-kelompokNN` di GitHub (ganti NN dengan nomor kelompok).
2. Unggah isi folder ini ke cabang `main`, lalu tambahkan B, C, dan D sebagai collaborator (Settings, Collaborators).
3. Aktifkan GitHub Pages: Settings, Pages, Source "Deploy from a branch", branch `main`, folder `/ (root)`.
4. Kirim tautan repositori ke dosen pada Milestone 1.

## Untuk semua anggota

1. Clone repositori, lalu buat cabang per fitur: `git switch -c fitur/katalog-filter`.
2. Commit dari akun GitHub masing-masing dengan pesan yang menjelaskan perubahan, misalnya `tambah filter kategori di katalog`. Target minimal 10 commit bermakna per anggota.
3. Push cabang, buka pull request ke `main`. Pemeriksa berputar: A memeriksa B, B memeriksa C, C memeriksa D, D memeriksa A.
4. Jangan commit pekerjaan anggota lain atas nama sendiri. Gunakan pull request ke cabang rekan, atau baris `Co-authored-by:` di pesan commit.
5. Temuan hasil uji silang dicatat sebagai issue (templat ada di `.github/ISSUE_TEMPLATE`).

## Hal yang sering salah

- Nama file dan folder huruf kecil tanpa spasi. macOS tidak membedakan huruf besar dan kecil, tetapi GitHub Pages membedakan, jadi `Katalog.html` dan `katalog.html` dianggap berbeda di server.
- Gunakan path relatif (`assets/css/style.css`), bukan `/assets/...`, karena situs berada di subfolder `/web1-kelompokNN/`.
- Jangan commit file `.DS_Store` (sudah ada di `.gitignore`).
