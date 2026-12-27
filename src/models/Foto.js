const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// Foto produk dan foto bukti pengantaran
const Foto = sequelize.define(
  'Foto',
  {
    nama: { type: DataTypes.STRING(255), primaryKey: true },
    tipe: { type: DataTypes.STRING(20), allowNull: false },
    data: { type: DataTypes.BLOB, allowNull: false },
  },
  { tableName: 'foto', timestamps: false },
);

module.exports = Foto;
