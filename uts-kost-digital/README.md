# KosDigital — Sistem Manajemen Kos-kosan

Aplikasi web *full-stack* berbasis **MERN Stack** (MongoDB, Express.js, React, Node.js) untuk mengelola operasional hunian kos-kosan secara terpadu dalam satu layar, mulai dari pemantauan status kamar, penagihan sewa otomatis via WhatsApp, pencatatan keluhan fasilitas, hingga analitik keuangan.

---

## Identitas Mahasiswa
* **Nama:** Nasswa Ovita
* **NIM:** 240511041
* **Kelas:** TI24D
* **Program Studi:** Teknik Informatika — Universitas Muhammadiyah Cirebon
* **Mata Kuliah:** Pemrograman Berbasis Platform (UTS)
* **Dosen Pengampu:** Bapak Sugianto

---

## Fitur Utama

1. **Dashboard Fokus Urgent (Satu Layar)**
   * Menampilkan ringkasan metrik real-time: jumlah kamar terisi/total kamar, total pemasukan lunas, dan total piutang belum dibayar.
   * Memprioritaskan antrean kamar yang membutuhkan tindakan segera secara berurutan (**Belum Bayar**, **Keluhan Fasilitas**, dan **Ulang Tahun Penghuni Hari Ini**).
   * Dilengkapi modal **Detail Hunian** untuk melihat informasi lengkap penghuni dan melakukan tindakan cepat.

2. **Manajemen Data Kamar (CRUD Lengkap)**
   * Formulir tambah dan ubah data kamar (*Nomor Kamar, Harga Sewa, Status Hunian, Status Tagihan, Nama Penghuni, Nomor WhatsApp, Tanggal Lahir, dan Laporan Kerusakan*).
   * **Tabel Rekap Kondisi Kamar** dengan fitur filter kategori cepat (*Semua*, *Kamar Kosong*, *Belum Bayar*, dan *Ada Kerusakan*).

3. **Integrasi Pengingat & Ucapan WhatsApp Otomatis**
   * Tombol **Kirim Tagihan WA** dan **Kirim Ucapan WA** yang secara otomatis menyusun draf pesan personal sesuai nama penghuni, nomor kamar, dan nominal tagihan.

4. **Analitik Keuangan & Okupansi**
   * Visualisasi **Diagram Donat** perbandingan persentase *Pemasukan Lunas vs Piutang*.
   * Visualisasi **Diagram Batang** tingkat okupansi kamar (*Terisi, Kosong, Mau Keluar*).
   * Buku kas rekap pembayaran sewa dengan tombol verifikasi cepat **Tandai Lunas**.

5. **Manajemen Keluhan & Utilitas Demo**
   * Daftar khusus keluhan fasilitas per kamar dengan tombol **Tandai Selesai**.
   * Menu **Pengaturan** untuk mengisi data kamar contoh (*seed demo*) maupun mereset database.

---

## Teknologi yang Digunakan

* **Frontend:** React (Vite), CSS3 (*Editorial Lavender Satin Glassmorphism UI*)
* **Backend:** Node.js, Express.js (ES Modules)
* **Database:** MongoDB Atlas & Mongoose ODM

---

## Struktur Direktori

```text
uts-kost-digital/
├── backend/
│   ├── models/
│   │   └── Room.js          # Skema Mongoose untuk data kamar & penghuni
│   ├── routes/
│   │   └── rooms.js         # Endpoint REST API (GET, POST, PUT, DELETE)
│   ├── .env                 # Konfigurasi PORT dan MONGO_URI
│   ├── package.json
│   └── server.js            # Entry point server Express.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Header & ringkasan statistik utama
│   │   │   ├── RoomCard.jsx      # Kartu kamar urgent & pop-up detail
│   │   │   ├── RoomForm.jsx      # Form tambah/edit & tabel rekap kamar
│   │   │   └── FinanceReport.jsx # Grafik keuangan, keluhan & pengaturan
│   │   ├── App.css               # Styling tema Editorial Lavender Satin
│   │   ├── App.jsx               # Manajemen state & navigasi halaman
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md