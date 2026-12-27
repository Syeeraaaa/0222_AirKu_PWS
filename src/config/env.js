require('dotenv').config();

// Di Vercel database memakai satu URL (POSTGRES_URL / DATABASE_URL).
// Di laptop memakai DB_HOST, DB_USER, dan seterusnya.
const databaseUrl = process.env.POSTGRES_URL || process.env.DATABASE_URL || '';

const wajib = databaseUrl ? ['JWT_ACCESS_SECRET'] : ['DB_HOST', 'DB_USER', 'DB_NAME', 'JWT_ACCESS_SECRET'];
const kosong = wajib.filter((key) => !process.env[key]);
if (kosong.length > 0) {
  console.error(`Variabel environment belum diisi: ${kosong.join(', ')}`);
  process.exit(1);
}

// Pecah URL database menjadi host, port, user, password, dan nama database
function dariUrl(teks) {
  const url = new URL(teks);
  return {
    host: url.hostname,
    port: Number(url.port) || 5432,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.slice(1)),
    // Database online wajib SSL, database di laptop tidak
    ssl: ['localhost', '127.0.0.1'].includes(url.hostname) ? false : { require: true, rejectUnauthorized: false },
    online: true,
  };
}

const config = {
  port: Number(process.env.PORT) || 3000,
  db: databaseUrl
    ? dariUrl(databaseUrl)
    : {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT) || 5432,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME,
        ssl: false,
        online: false,
      },
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    accessExpiresIn: '15m', // untuk access token 15 menit
    refreshExpiresDays: 7, //untuk refresh token 7 hari
  },
  admin: {
    nama: process.env.ADMIN_NAMA || 'Admin Depot',
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
    noHp: process.env.ADMIN_NO_HP,
  },
};

module.exports = config;