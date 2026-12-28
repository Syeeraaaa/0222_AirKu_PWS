# AirKu API

REST API untuk aplikasi pemesanan antar galon pada depot air isi ulang, dibangun dengan Express.js, Sequelize, dan PostgreSQL.

## Link Project

- **Dokumentasi API (Swagger UI):** https://0222-air-ku-pws-3crl.vercel.app/api-docs
- **Cek status server dan database:** https://0222-air-ku-pws-3crl.vercel.app/health
- **Dokumen OpenAPI (JSON):** https://0222-air-ku-pws-3crl.vercel.app/openapi.json
- **Repository GitHub:** https://github.com/Syeeraaaa/0222_AirKu_PWS
- **ERD:** https://docs.google.com/document/d/1hkphYb-y4sLeiirJNniEMVjnDfNwBAiHGWrGqCsDlZA/edit?usp=sharing
- **Use Case Diagram:** https://docs.google.com/document/d/1hkphYb-y4sLeiirJNniEMVjnDfNwBAiHGWrGqCsDlZA/edit?usp=sharing

## Fitur

- **Autentikasi:** register, login, refresh token, dan logout menggunakan JWT. Password disimpan dalam bentuk hash bcrypt.
- **Hak akses 2 role:** admin dan pelanggan.
- **Produk:** tambah, lihat, ubah, hapus, dan cari produk, lengkap dengan foto.
- **Alamat:** pelanggan mengelola alamat pengantaran dengan satu alamat utama.
- **Pesanan:** stok berkurang otomatis, status `Menunggu → Diproses → Diantar → Selesai`, dan pembatalan yang mengembalikan stok.
- **Langganan:** jadwal pesanan rutin harian atau mingguan.
- **Pelanggan:** admin mengelola data pelanggan, dan pelanggan mengubah profilnya sendiri.

## Hak Akses

| Fitur | Admin | Pelanggan |
|---|---|---|
| Produk | Kelola semua | Lihat yang aktif dan tersedia |
| Upload foto | Ya | Tidak |
| Alamat | Lihat semua | Kelola milik sendiri |
| Langganan | Lihat semua | Kelola milik sendiri |
| Pesanan | Lihat semua, ubah status, hapus | Buat, lihat, dan batalkan milik sendiri |
| Pelanggan | Kelola semua | Ubah profil sendiri |

## Teknologi

Node.js, Express.js, PostgreSQL (Neon), Sequelize, JWT, bcrypt, Multer, Swagger UI, dan Vercel.

## Cara Menggunakan API

1. Buka [Swagger UI](https://0222-air-ku-pws-3crl.vercel.app/api-docs).
2. Daftar melalui `POST /auth/register`, lalu login melalui `POST /auth/login`.
3. Salin `access_token` dari respons login.
4. Klik **Authorize**, lalu tempel token tanpa kata `Bearer`.
5. Pilih endpoint, klik **Try it out**, lalu **Execute**.

Access token berlaku 15 menit. Gunakan `POST /auth/refresh` untuk mendapatkan token baru.

Contoh respons:

```json
{
  "success": true,
  "message": "Login berhasil",
  "data": {}
}
```

## Menjalankan di Lokal

1. Clone repository dan jalankan `npm install`.
2. Salin `.env.example` menjadi `.env`, lalu isi password PostgreSQL dan `JWT_ACCESS_SECRET`.
3. Buat tabel dan akun admin (perintah `db:init` menghapus data lama):

```bash
npm run db:init
npm run seed
```

4. Jalankan `npm run dev`, lalu buka `http://localhost:3000/api-docs`.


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


### Minggu 16 (28 Desember 2026)

- **Dokumentasi API dengan Swagger** (`fea234c`, `8a7ae32`): Menambahkan `docs/openapi.json` (OpenAPI 3.0.3) yang mendokumentasikan 30 endpoint dan `docs/swagger.js` untuk menampilkan Swagger UI di `/api-docs`, lengkap dengan autentikasi JWT melalui tombol Authorize.

- **Koneksi Database Online** (`fe186e0`, `4980928`, `0385a15`, `38b0b6a`, `30f5f3c`): Menambahkan dukungan `POSTGRES_URL` / `DATABASE_URL` dengan SSL agar aplikasi dapat terhubung ke PostgreSQL di Neon, tanpa mengubah konfigurasi database lokal.

- **Penyimpanan Foto ke Database** (`c0e17c1`, `6d73ef6`, `5f2e850`, `08b9abb`, `cfad2eb`, `0d86f2f`): Menambahkan tabel dan model `foto`, serta mengubah upload dari folder `uploads` ke database karena Vercel tidak mendukung penyimpanan file permanen. Foto ditampilkan melalui `GET /uploads/:nama`.

- **Validasi Foto Asinkron** (`fcb0e3c`, `d4a8af0`, `2e71837`, `93cad87`, `59f0c4e`): Menyesuaikan validasi dan controller produk serta pesanan agar keberadaan foto diperiksa langsung ke database.

- **Penyesuaian Zona Waktu WIB** (`f643421`, `c0e17c1`): Menghitung jatuh tempo langganan dan waktu pembuatan data menggunakan WIB, karena server Vercel memakai waktu UTC.

- **Deployment ke Vercel** (`05285cf`): Mengekspor aplikasi Express dari `src/index.js` agar dapat dijalankan di Vercel dan menghubungkannya dengan database Neon. API dapat diakses di https://0222-air-ku-pws-3crl.vercel.app/api-docs.
