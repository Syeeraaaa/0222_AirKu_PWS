const fs = require('fs');
const path = require('path');
const { Client } = require('pg');
const config = require('../src/config/env');

const koneksi = (database) =>
  new Client({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database,
    ssl: config.db.ssl,
  });

// Buat database kalau belum ada, lewat database bawaan "postgres"
async function buatDatabase(nama) {
  const client = koneksi('postgres');
  await client.connect();
  try {
    const { rowCount } = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [nama]);
    if (rowCount === 0) {
      await client.query(`CREATE DATABASE ${client.escapeIdentifier(nama)}`);
      console.log(`Database "${nama}" berhasil dibuat.`);
    }
  } finally {
    await client.end();
  }
}

async function init() {
  // Database online (Neon, Supabase, dll.) sudah dibuat oleh penyedianya
  if (!config.db.online) await buatDatabase(config.db.database);

  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  const client = koneksi(config.db.database);
  await client.connect();
  try {
    await client.query(sql);
    console.log('Skema database berhasil dibuat. Lanjutkan dengan: npm run seed');
  } finally {
    await client.end();
  }
}

init().catch((err) => {
  console.error('Gagal membuat skema:', err.message || err.code || err);
  process.exit(1);
});