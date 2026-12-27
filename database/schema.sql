-- =====================================================================
-- Skema database AirKu (PostgreSQL)
-- Dijalankan lewat "npm run db:init", atau tempel di Query Tool pgAdmin
-- pada database airku. PERHATIAN: semua tabel lama dihapus lalu dibuat ulang.
-- =====================================================================

DROP TABLE IF EXISTS foto;
DROP TABLE IF EXISTS refresh_token;
DROP TABLE IF EXISTS langganan;
DROP TABLE IF EXISTS pesanan;
DROP TABLE IF EXISTS alamat;
DROP TABLE IF EXISTS produk;
DROP TABLE IF EXISTS "user";

DROP TYPE IF EXISTS enum_user_role;
DROP TYPE IF EXISTS enum_user_status;
DROP TYPE IF EXISTS enum_produk_jenis;
DROP TYPE IF EXISTS enum_produk_status;
DROP TYPE IF EXISTS enum_pesanan_status;
DROP TYPE IF EXISTS enum_langganan_frekuensi;
DROP TYPE IF EXISTS enum_langganan_hari;
DROP TYPE IF EXISTS enum_langganan_status;

-- ---------------------------------------------------------------------
-- Tipe ENUM: di PostgreSQL dibuat terpisah sebelum tabelnya
-- ---------------------------------------------------------------------
CREATE TYPE enum_user_role           AS ENUM ('admin', 'pelanggan');
CREATE TYPE enum_user_status         AS ENUM ('aktif', 'nonaktif');
CREATE TYPE enum_produk_jenis        AS ENUM ('Galon Isi Ulang', 'Galon Baru', 'Segel/Tutup');
CREATE TYPE enum_produk_status       AS ENUM ('aktif', 'nonaktif');
CREATE TYPE enum_pesanan_status      AS ENUM ('Menunggu', 'Diproses', 'Diantar', 'Selesai', 'Dibatalkan');
CREATE TYPE enum_langganan_frekuensi AS ENUM ('harian', 'mingguan');
CREATE TYPE enum_langganan_hari      AS ENUM ('Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu');
CREATE TYPE enum_langganan_status    AS ENUM ('Aktif', 'Jeda', 'Berhenti');

-- ---------------------------------------------------------------------
-- user: admin dan pelanggan (REQ-AUT-01, REQ-OTO-01)
-- "user" adalah kata khusus di PostgreSQL, jadi harus memakai tanda kutip dua
-- ---------------------------------------------------------------------
CREATE TABLE "user" (
  id            SERIAL       PRIMARY KEY,
  nama          VARCHAR(100) NOT NULL,
  email         VARCHAR(100) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  no_hp         VARCHAR(15)  NOT NULL,
  role          enum_user_role   NOT NULL DEFAULT 'pelanggan',
  status        enum_user_status NOT NULL DEFAULT 'aktif',
  created_at    TIMESTAMP(0) NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Jakarta'),
  CONSTRAINT uq_user_email UNIQUE (email)
);

-- ---------------------------------------------------------------------
-- alamat: alamat pengantaran milik pelanggan (REQ-ALM-01..05)
-- ---------------------------------------------------------------------
CREATE TABLE alamat (
  id             SERIAL       PRIMARY KEY,
  user_id        INTEGER      NOT NULL,
  label          VARCHAR(50)  NOT NULL,
  alamat_lengkap VARCHAR(255) NOT NULL,
  catatan        VARCHAR(255) NULL,
  is_utama       BOOLEAN      NOT NULL DEFAULT FALSE,
  CONSTRAINT fk_alamat_user FOREIGN KEY (user_id)
    REFERENCES "user" (id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- produk: galon dan perlengkapannya (REQ-PRD-01..06)
-- PostgreSQL tidak punya UNSIGNED, jadi nilai negatif ditolak dengan CHECK
-- ---------------------------------------------------------------------
CREATE TABLE produk (
  id        SERIAL       PRIMARY KEY,
  nama      VARCHAR(100) NOT NULL,
  jenis     enum_produk_jenis NOT NULL,
  deskripsi TEXT         NULL,
  harga     INTEGER      NOT NULL,
  stok      INTEGER      NOT NULL DEFAULT 0,
  foto      VARCHAR(255) NULL,
  status    enum_produk_status NOT NULL DEFAULT 'aktif',
  CONSTRAINT chk_produk_harga CHECK (harga >= 0),
  CONSTRAINT chk_produk_stok CHECK (stok >= 0)
);

-- ---------------------------------------------------------------------
-- pesanan: satu pesanan = satu produk ke satu alamat (REQ-PSN-01..09)
-- user, produk, dan alamat yang sudah dipakai pesanan tidak bisa dihapus,
-- sehingga riwayat tetap aman
-- ---------------------------------------------------------------------
CREATE TABLE pesanan (
  id            SERIAL       PRIMARY KEY,
  user_id       INTEGER      NOT NULL,
  produk_id     INTEGER      NOT NULL,
  alamat_id     INTEGER      NOT NULL,
  jumlah        INTEGER      NOT NULL,
  total_harga   INTEGER      NOT NULL,
  catatan       VARCHAR(255) NULL,
  status        enum_pesanan_status NOT NULL DEFAULT 'Menunggu',
  foto_bukti    VARCHAR(255) NULL,
  tanggal_pesan TIMESTAMP(0) NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Jakarta'),
  CONSTRAINT chk_pesanan_jumlah CHECK (jumlah >= 1),
  CONSTRAINT chk_pesanan_total CHECK (total_harga >= 0),
  CONSTRAINT fk_pesanan_user FOREIGN KEY (user_id)
    REFERENCES "user" (id) ON DELETE RESTRICT,
  CONSTRAINT fk_pesanan_produk FOREIGN KEY (produk_id)
    REFERENCES produk (id) ON DELETE RESTRICT,
  CONSTRAINT fk_pesanan_alamat FOREIGN KEY (alamat_id)
    REFERENCES alamat (id) ON DELETE RESTRICT
);

-- ---------------------------------------------------------------------
-- langganan: jadwal pesanan rutin, sifatnya pengingat (REQ-LGN-01..06)
-- hari: wajib untuk mingguan, NULL untuk harian
-- terakhir_dipesan: kolom internal, tanggal terakhir
--   tombol "Pesan Sekarang" dipakai, supaya tidak bisa dua kali sehari
-- ---------------------------------------------------------------------
CREATE TABLE langganan (
  id               SERIAL  PRIMARY KEY,
  user_id          INTEGER NOT NULL,
  produk_id        INTEGER NOT NULL,
  alamat_id        INTEGER NOT NULL,
  jumlah           INTEGER NOT NULL,
  frekuensi        enum_langganan_frekuensi NOT NULL,
  hari             enum_langganan_hari NULL,
  tanggal_mulai    DATE    NOT NULL,
  status           enum_langganan_status NOT NULL DEFAULT 'Aktif',
  terakhir_dipesan DATE    NULL,
  CONSTRAINT chk_langganan_jumlah CHECK (jumlah >= 1),
  CONSTRAINT fk_langganan_user FOREIGN KEY (user_id)
    REFERENCES "user" (id) ON DELETE CASCADE,
  CONSTRAINT fk_langganan_produk FOREIGN KEY (produk_id)
    REFERENCES produk (id) ON DELETE RESTRICT,
  CONSTRAINT fk_langganan_alamat FOREIGN KEY (alamat_id)
    REFERENCES alamat (id) ON DELETE RESTRICT
);

-- ---------------------------------------------------------------------
-- refresh_token: refresh token yang masih aktif
-- Kolom token menyimpan HASH SHA-256 dari token, bukan token aslinya,
-- supaya kalau database bocor token tidak bisa langsung dipakai.
-- ---------------------------------------------------------------------
CREATE TABLE refresh_token (
  id         SERIAL    PRIMARY KEY,
  user_id    INTEGER   NOT NULL,
  token      CHAR(64)  NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  CONSTRAINT uq_refresh_token UNIQUE (token),
  CONSTRAINT fk_refresh_user FOREIGN KEY (user_id)
    REFERENCES "user" (id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- foto: isi foto produk dan foto bukti pengantaran
-- Disimpan di database karena Vercel tidak bisa menyimpan file.
-- produk.foto dan pesanan.foto_bukti berisi nama dari tabel ini.
-- ---------------------------------------------------------------------
CREATE TABLE foto (
  nama VARCHAR(255) PRIMARY KEY,
  tipe VARCHAR(20)  NOT NULL,
  data BYTEA        NOT NULL
);