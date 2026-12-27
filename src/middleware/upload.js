const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const { createError } = require('./error');
const { Foto } = require('../models');

const EKSTENSI = { 'image/jpeg': '.jpg', 'image/png': '.png' };

function fileFilter(req, file, cb) {
  const ext = path.extname(file.originalname || '').toLowerCase();
  const tipeOk = Boolean(EKSTENSI[file.mimetype]);
  const extOk = ext === '' || ['.jpg', '.jpeg', '.png'].includes(ext);
  if (tipeOk && extOk) return cb(null, true);
  return cb(createError(400, 'Format foto harus JPG atau PNG', { foto: 'Format foto harus JPG atau PNG' }));
}

// Foto ditampung di memori lalu disimpan ke database,
// karena Vercel tidak bisa menyimpan file ke folder uploads
const uploadFoto = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
}).single('foto');

const buatNamaFile = (mimetype) => `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${EKSTENSI[mimetype]}`;

// Cek isi file, bukan hanya nama dan tipenya
function isGambarAsli(buf) {
  const jpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  const png = buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  return jpg || png;
}

async function fotoAda(nama) {
  if (typeof nama !== 'string' || !/^[A-Za-z0-9_-]+\.(jpg|png)$/.test(nama)) return false;
  return (await Foto.count({ where: { nama } })) > 0;
}

module.exports = { uploadFoto, buatNamaFile, isGambarAsli, fotoAda };