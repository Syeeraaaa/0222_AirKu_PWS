const { Sequelize } = require('sequelize');
const pg = require('pg');
const config = require('./env');

// Kolom TIMESTAMP (kode tipe 1114) dikembalikan sebagai teks apa adanya,
// mis. "2026-12-21 08:30:00", supaya tidak bergeser karena zona waktu
pg.types.setTypeParser(1114, (nilai) => nilai);

const sequelize = new Sequelize(config.db.database, config.db.user, config.db.password, {
  host: config.db.host,
  port: config.db.port,
  dialect: 'postgres',
  dialectModule: pg,
  timezone: '+07:00', // WIB
  logging: false,
  dialectOptions: config.db.ssl ? { ssl: config.db.ssl } : {},
  pool: { max: process.env.VERCEL ? 3 : 10, min: 0, acquire: 30000, idle: 10000 },
});

module.exports = sequelize;