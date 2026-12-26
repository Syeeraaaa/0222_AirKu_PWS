## Progress Mingguan

### Minggu 15 (26 Desember 2026)

- **Inisialisasi Proyek & Dependensi** (`e513485`, `56439d0`): Menambahkan `package.json` dan `package-lock.json` berisi dependensi utama (`express`, `sequelize`, `mysql2`, `jsonwebtoken`, `bcryptjs`, `multer`, `cors`, `dotenv`) serta skrip `start`, `dev`, `db:init`, dan `seed`.

- **Konfigurasi `.gitignore` & Contoh Environment** (`2b68ced`, `e856c06`): Menambahkan `.gitignore` untuk mengabaikan `node_modules/`, `.env`, `uploads/*`, `.DS_Store`, dan `Thumbs.db`, serta `.env.example` sebagai contoh pengaturan port, koneksi MySQL, rahasia JWT, dan akun admin awal.

- **Skema Database MySQL** (`8b5da8a`): Menambahkan `database/schema.sql` berisi 6 tabel (`user`, `alamat`, `produk`, `pesanan`, `langganan`, `refresh_token`) dengan `FOREIGN KEY`, `ENUM` status, `CHECK (jumlah >= 1)`, dan `ON DELETE RESTRICT` pada `pesanan` agar riwayat pesanan tetap aman.

- **Inisialisasi Database & Seed Admin** (`960adfd`, `96bafc0`): Menambahkan `database/init.js` untuk menjalankan `schema.sql` (`npm run db:init`) dan `database/seed.js` untuk membuat akun admin dengan password ter-hash `bcrypt` (`npm run seed`), lengkap dengan validasi email, password, dan nomor HP.

- **Konfigurasi Sequelize & Environment** (`1fdd4fa`, `e71d002`): Menambahkan `src/config/db.js` untuk koneksi Sequelize ke MySQL dan `src/config/env.js` untuk membaca `.env`, memeriksa variabel wajib, serta mengatur masa berlaku access token 15 menit dan refresh token 7 hari.

- **Model Sequelize & Relasi Antar Tabel** (`ae5b7a1`, `7ee307e`, `89fc4f3`, `0eeb30c`, `33e1c4f`, `06bc99d`, `874bfbb`): Membuat model `Alamat.js`, `Langganan.js`, `Pesanan.js`, `Produk.js`, `User.js`, dan `RefreshToken.js` dengan `timestamps: false`, serta `models/index.js` yang mendefinisikan relasi `hasMany` / `belongsTo`.

- **Middleware Autentikasi, Otorisasi & Error** (`a10d979`, `828866e`): Menambahkan `middleware/auth.js` berisi `authenticate` (verifikasi JWT, menolak akun nonaktif → `401`) dan `authorize(...roles)` (cek peran → `403`), serta `middleware/error.js` untuk penanganan error terpusat (`createError`, `notFound`, `errorHandler`).

- **Middleware Upload & Folder Uploads** (`2cbea8e`, `0c1eecd`): Menambahkan `middleware/upload.js` dengan `multer` (hanya JPG/PNG, maksimal 2 MB) beserta fungsi `isGambarAsli` untuk memeriksa isi file gambar, serta `uploads/.gitkeep` agar folder penyimpanan foto ikut ter-commit.

- **Helper Validasi & Format Respons** (`511050e`): Menambahkan `utils/helper.js` berisi fungsi validasi (`cekEmail`, `cekNoHp`, `cekPassword`, `cekAngka`, `cekPilihan`, `cekFoto`) serta format respons sukses `{ success, message, data }`.
