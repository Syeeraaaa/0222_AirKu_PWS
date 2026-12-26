## Progress Mingguan

### Minggu 15 (26 Desember - 27 Desember 2026)

- **Inisialisasi Proyek & Dependensi** (`e513485`, `56439d0`): Menambahkan `package.json` dan `package-lock.json` berisi dependensi utama (`express`, `sequelize`, `mysql2`, `jsonwebtoken`, `bcryptjs`, `multer`, `cors`, `dotenv`) serta skrip `start`, `dev`, `db:init`, dan `seed`.

- **Konfigurasi `.gitignore` & Contoh Environment** (`2b68ced`, `e856c06`): Menambahkan `.gitignore` untuk mengabaikan `node_modules/`, `.env`, `uploads/*`, `.DS_Store`, dan `Thumbs.db`, serta `.env.example` sebagai contoh pengaturan port, koneksi MySQL, rahasia JWT, dan akun admin awal.

- **Skema Database MySQL** (`8b5da8a`): Menambahkan `database/schema.sql` berisi 6 tabel (`user`, `alamat`, `produk`, `pesanan`, `langganan`, `refresh_token`) dengan `FOREIGN KEY`, `ENUM` status, `CHECK (jumlah >= 1)`, dan `ON DELETE RESTRICT` pada `pesanan` agar riwayat pesanan tetap aman.

- **Inisialisasi Database & Seed Admin** (`960adfd`, `96bafc0`): Menambahkan `database/init.js` untuk menjalankan `schema.sql` (`npm run db:init`) dan `database/seed.js` untuk membuat akun admin dengan password ter-hash `bcrypt` (`npm run seed`), lengkap dengan validasi email, password, dan nomor HP.

- **Konfigurasi Sequelize & Environment** (`1fdd4fa`, `e71d002`): Menambahkan `src/config/db.js` untuk koneksi Sequelize ke MySQL dan `src/config/env.js` untuk membaca `.env`, memeriksa variabel wajib, serta mengatur masa berlaku access token 15 menit dan refresh token 7 hari.

- **Model Sequelize & Relasi Antar Tabel** (`ae5b7a1`, `7ee307e`, `89fc4f3`, `0eeb30c`, `33e1c4f`, `06bc99d`, `874bfbb`): Membuat model `Alamat.js`, `Langganan.js`, `Pesanan.js`, `Produk.js`, `User.js`, dan `RefreshToken.js` dengan `timestamps: false`, serta `models/index.js` yang mendefinisikan relasi `hasMany` / `belongsTo`.

- **Middleware Autentikasi, Otorisasi & Error** (`a10d979`, `828866e`): Menambahkan `middleware/auth.js` berisi `authenticate` (verifikasi JWT, menolak akun nonaktif → `401`) dan `authorize(...roles)` (cek peran → `403`), serta `middleware/error.js` untuk penanganan error terpusat (`createError`, `notFound`, `errorHandler`).

- **Middleware Upload & Folder Uploads** (`2cbea8e`, `0c1eecd`): Menambahkan `middleware/upload.js` dengan `multer` (hanya JPG/PNG, maksimal 2 MB) beserta fungsi `isGambarAsli` untuk memeriksa isi file gambar, serta `uploads/.gitkeep` agar folder penyimpanan foto ikut ter-commit.

- **Helper Validasi & Format Respons** (`511050e`): Menambahkan `utils/helper.js` berisi fungsi validasi (`cekEmail`, `cekNoHp`, `cekPassword`, `cekAngka`, `cekPilihan`, `cekFoto`) serta format respons sukses `{ success, message, data }`.
- **Migrasi Database dari MySQL ke PostgreSQL** (`b63cc3f`, `543e085`, `6751824`, `6400c9c`, `c3764fa`, `6131785`, `cb4730d`): Mengganti `mysql2` dengan `pg` dan `pg-hstore` agar database dapat dikelola melalui pgAdmin, menyesuaikan `schema.sql` (`SERIAL`, `CREATE TYPE ... AS ENUM`, `TIMESTAMP`, `CHECK`), serta memperbarui `init.js` agar database dibuat otomatis jika belum ada.

- **Penyesuaian Model & Error Handler untuk PostgreSQL** (`9e145ad`, `d01133a`, `885cec0`, `2b53fcb`, `0eccedf`, `3f8b004`, `0b465f2`): Mengubah tipe `INTEGER.UNSIGNED` menjadi `INTEGER` pada seluruh model dan mengganti kode error MySQL dengan kode error PostgreSQL pada `middleware/error.js`.

- **Validasi Input** (`134d8fd`, `045dd26`, `3a95bf0`, `5517626`, `448d03b`, `9f56c2f`): Menambahkan validasi untuk alamat, autentikasi, langganan, produk, pelanggan, dan pesanan pada folder `src/validations`.

- **Modul API Autentikasi** (`/auth`) (`0060c70`): Mengimplementasikan register, login, refresh token, dan logout. Refresh token disimpan dalam bentuk hash SHA-256 dan dihapus saat logout.

- **Modul API Produk & Upload Foto** (`/produk`, `/upload`) (`6175fc6`, `da0dc22`): Mengimplementasikan CRUD dan pencarian produk, serta unggah foto khusus admin. Produk yang sudah dipakai dinonaktifkan, bukan dihapus.

- **Modul API Pesanan** (`/pesanan`) (`c235ac7`): Mengimplementasikan pembuatan pesanan dengan pengurangan stok dalam transaksi, alur status `Menunggu → Diproses → Diantar → Selesai`, dan pembatalan dengan pengembalian stok.

- **Modul API Pelanggan & Alamat** (`/pelanggan`, `/alamat`) (`071a3cc`, `f8847db`): Mengimplementasikan CRUD dan pencarian pelanggan serta alamat, dengan aturan satu alamat utama per pelanggan.

- **Modul API Langganan** (`/langganan`) (`ef1d402`): Mengimplementasikan langganan harian/mingguan dengan status `Aktif` / `Jeda` / `Berhenti` dan penanda jatuh tempo untuk tombol "Pesan Sekarang".

- **Routing & Entry Point Server** (`d0bd6a7`, `f046458`): Menambahkan `routes/index.js` untuk seluruh endpoint dengan middleware `authenticate` dan `authorize`, serta `src/index.js` sebagai entry point server.
