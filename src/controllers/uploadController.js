const { Foto } = require('../models');
const { createError } = require('../middleware/error');
const { buatNamaFile, isGambarAsli } = require('../middleware/upload');
const h = require('../utils/helper');

// POST /upload (Admin)
exports.upload = h.handle(async (req, res) => {
  if (!req.file) throw createError(400, 'Foto wajib dipilih', { foto: 'Foto wajib dipilih' });

  if (!isGambarAsli(req.file.buffer)) {
    throw createError(400, 'Format foto harus JPG atau PNG', { foto: 'Format foto harus JPG atau PNG' });
  }

  const nama = buatNamaFile(req.file.mimetype);
  await Foto.create({ nama, tipe: req.file.mimetype, data: req.file.buffer });

  h.kirim(res, 201, 'Foto berhasil diunggah', { nama_file: nama, url: `/uploads/${nama}` });
});

// GET /uploads/:nama - menampilkan foto
exports.lihat = h.handle(async (req, res) => {
  const foto = await Foto.findByPk(req.params.nama);
  if (!foto) throw createError(404, 'Foto tidak ditemukan');
  res.set('Cache-Control', 'public, max-age=86400');
  res.type(foto.tipe).send(foto.data);
});