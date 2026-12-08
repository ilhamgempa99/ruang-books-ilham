# Ruang Books Ilham

Website katalog buku + review dengan dashboard admin. Frontend statis, database/auth/storage memakai Supabase.

## Isi folder
- `index.html`: website publik.
- `admin.html`: dashboard admin.
- `styles.css`: desain responsif.
- `app.js`: katalog, pencarian, kategori, modal review.
- `admin.js`: login, tambah/edit/hapus buku, upload cover.
- `config.js`: konfigurasi project Supabase.
- `supabase-setup.sql`: tabel dan aturan akses database.

## Langkah 1 - Siapkan Supabase (gratis)
1. Buat akun di https://supabase.com/ lalu buat project baru.
2. Simpan password database project di tempat aman.
3. Buka **Project Settings > API** (atau API Keys).
4. Salin **Project URL** dan **anon/public key**.
5. Buka `config.js`, ganti `PASTE_SUPABASE_PROJECT_URL_HERE` dan `PASTE_SUPABASE_ANON_PUBLIC_KEY_HERE` dengan nilai project milikmu.
   - Gunakan hanya anon/public key di frontend.
   - Jangan pernah menaruh `service_role` key di file website.
6. Buka **SQL Editor > New query**, salin seluruh isi `supabase-setup.sql`, lalu klik Run.
7. Buka **Authentication > Users > Add user**, buat email dan password admin milikmu.
8. Matikan pendaftaran publik (public sign-ups) di pengaturan Authentication. Dashboard tidak menyediakan tombol daftar.
9. Setelah login, dashboard ada di `/admin.html`.

## Langkah 2 - Uji di komputer
Cara paling mudah: buka folder ini menggunakan VS Code dan ekstensi Live Server, lalu klik **Go Live**.
Alternatif: gunakan server lokal sederhana dari folder ini dengan `python -m http.server 8000`, lalu buka `http://localhost:8000`.

Jangan menguji dashboard lewat `file://` karena beberapa fitur browser/Supabase memerlukan server lokal.

## Langkah 3 - Hosting gratis dengan GitHub Pages
1. Buat akun GitHub di https://github.com/ jika belum punya.
2. Buat repository baru, misalnya `ruang-books-ilham`.
3. Upload semua file dari folder ini ke root repository.
4. Buka **Settings > Pages**.
5. Pada Build and deployment, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu Save.
6. Tunggu proses publikasi. GitHub akan memberikan alamat website `https://USERNAME.github.io/ruang-books-ilham/`.
7. Link admin: tambahkan `admin.html` di akhir alamat tersebut.
8. Masukkan alamat website publik ke bio TikTok.

## Cara menambah buku
1. Buka alamat website yang diakhiri `/admin.html`.
2. Login memakai email dan password admin Supabase.
3. Isi judul, penulis, kategori, cover (unggah gambar atau masukkan URL), deskripsi, review, dan link produk TikTok Shop.
4. Pilih status tayang atau draft, lalu klik **Simpan buku**.
5. Buku tayang otomatis di halaman publik jika statusnya “Tampilkan di website”.

## Catatan keamanan dan batasan
- Jangan membagikan password admin atau anon key bersama service-role key. Anon key memang digunakan di frontend; keamanan data ditentukan oleh Row Level Security.
- SQL awal memberi hak tulis kepada semua akun yang berhasil login. Karena itu, **wajib matikan public sign-ups** dan jangan membuat akun pengguna lain. Untuk penggunaan tim atau admin berganda, kebijakan perlu diperketat dengan role admin khusus.
- Halaman admin tidak ditautkan secara mencolok dari navigasi publik, tetapi URL-nya bukan rahasia. Perlindungan sebenarnya adalah login dan kebijakan database.
- Website ini belum memiliki analytics klik atau transaksi. TikTok Shop/affiliate tracking bergantung pada link affiliate yang dimasukkan.
- Jika cover sudah diunggah lalu diganti, file cover lama tidak otomatis dihapus dari Storage.
- Demo buku hanya contoh tampilan saat konfigurasi Supabase belum diisi. Tautan beli pada demo sengaja tidak aktif.
