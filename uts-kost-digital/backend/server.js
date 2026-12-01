import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import roomRoutes from './routes/rooms.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/rooms', roomRoutes);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB KosDigital terhubung'))
  .catch((err) => console.error('❌ Gagal koneksi:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server KosDigital: http://localhost:${PORT}`));