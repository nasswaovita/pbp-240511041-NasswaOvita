import express from 'express';
import Room from '../models/Room.js';

const router = express.Router();

// GET semua kamar
router.get('/', async (req, res) => {
  try {
    const rooms = await Room.find().sort({ nomorKamar: 1 });
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST tambah kamar baru
router.post('/', async (req, res) => {
  try {
    const payload = {
      ...req.body,
      tanggalLahir: req.body.tanggalLahir ? req.body.tanggalLahir : null
    };
    const room = new Room(payload);
    const saved = await room.save();
    res.status(201).json(saved);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: `Nomor kamar "${req.body.nomorKamar}" sudah terdaftar!` });
    }
    res.status(400).json({ message: err.message });
  }
});

// PUT update data kamar
router.put('/:id', async (req, res) => {
  try {
    const payload = { ...req.body };
    if ('tanggalLahir' in payload) {
      payload.tanggalLahir = payload.tanggalLahir ? payload.tanggalLahir : null;
    }
    const updated = await Room.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Kamar tidak ditemukan' });
    res.json(updated);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: `Nomor kamar "${req.body.nomorKamar}" sudah dipakai kamar lain!` });
    }
    res.status(400).json({ message: err.message });
  }
});

// DELETE hapus kamar
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Room.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Kamar tidak ditemukan' });
    res.json({ message: 'Kamar berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;