const express = require('express');
const cors = require('cors');
const config = require('./config/env');
const { sequelize } = require('./models');
const routes = require('./routes');
const upload = require('./controllers/uploadController');
const { notFound, errorHandler } = require('./middleware/error');

const app = express();
app.use(cors());
app.use(express.json());

// Dokumentasi Swagger: /api-docs dan /openapi.json
app.use(require('./docs/swagger'));
app.get('/', (req, res) => res.redirect('/api-docs'));

app.get('/uploads/:nama', upload.lihat);

app.get('/health', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({ success: true, message: 'Server dan database berjalan normal', data: { database: 'terhubung' } });
  } catch (err) {
    console.error('Gagal terhubung ke PostgreSQL:', err.message);
    res.status(500).json({ success: false, message: 'Database tidak dapat dihubungi' });
  }
});

app.use('/', routes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Terhubung ke PostgreSQL');
  } catch (err) {
    console.error('Gagal terhubung ke PostgreSQL:', err.message);
    console.error('Cek server PostgreSQL sudah berjalan dan isi .env sudah benar.');
    process.exit(1);
  }

  app.listen(config.port, '0.0.0.0', () => {
    console.log(`AirKu API berjalan di http://localhost:${config.port}`);
    console.log(`Swagger UI: http://localhost:${config.port}/api-docs`);
  });
}

// Di laptop server dijalankan sendiri. Di Vercel cukup app yang diekspor.
if (require.main === module && !process.env.VERCEL) start();

module.exports = app;