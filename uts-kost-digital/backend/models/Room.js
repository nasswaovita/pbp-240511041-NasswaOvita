import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema(
  {
    nomorKamar: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    namaPenghuni: {
      type: String,
      default: '-'
    },
    noWa: {
      type: String,
      default: ''
    },
    tanggalLahir: {
      type: Date,
      default: null
    },
    hargaSewa: {
      type: Number,
      required: true
    },
    statusKamar: {
      type: String,
      enum: ['Terisi', 'Kosong', 'Mau Keluar'],
      default: 'Terisi'
    },
    statusTagihan: {
      type: String,
      enum: ['Lunas', 'Belum Bayar'],
      default: 'Belum Bayar'
    },
    laporanKerusakan: {
      type: String,
      default: 'Tidak ada keluhan'
    }
  },
  { timestamps: true }
);

export default mongoose.model('Room', roomSchema);