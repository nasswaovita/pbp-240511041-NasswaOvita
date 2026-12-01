import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import RoomForm from './components/RoomForm';
import RoomCard, { RoomDetailModal } from './components/RoomCard';
import FinanceReport from './components/FinanceReport';
import './App.css';

const API_URL = 'http://localhost:5000/api/rooms';

export default function App() {
  const [rooms, setRooms] = useState([]);
  const [activePage, setActivePage] = useState('dashboard');
  const [editingRoom, setEditingRoom] = useState(null);
  const [detailRoomId, setDetailRoomId] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchRooms = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setRooms(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Gagal mengambil data kamar:', err);
      setRooms([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const isBirthdayToday = (room) => {
    if (!room.tanggalLahir || room.statusKamar === 'Kosong') return false;
    const today = new Date();
    const bday = new Date(room.tanggalLahir);
    return today.getDate() === bday.getDate() && today.getMonth() === bday.getMonth();
  };

  const getUrgencyScore = (room) => {
    if (room.statusKamar === 'Kosong') return 0;
    const belumBayar = room.statusTagihan === 'Belum Bayar';
    const adaKeluhan = room.laporanKerusakan && room.laporanKerusakan !== 'Tidak ada keluhan';
    const ultah = isBirthdayToday(room);

    if (belumBayar && adaKeluhan) return 5;
    if (belumBayar) return 4;
    if (adaKeluhan) return 3;
    if (ultah) return 2;
    return 0;
  };

  const safeRooms = Array.isArray(rooms) ? rooms : [];
  const urgentRooms = safeRooms
    .filter((room) => getUrgencyScore(room) > 0)
    .sort((a, b) => getUrgencyScore(b) - getUrgencyScore(a));

  const detailRoom = safeRooms.find((r) => r._id === detailRoomId) || null;

  const handleSeedDemo = async () => {
    const todayStr = new Date().toISOString().split('T')[0];
    const sampleRooms = [
      {
        nomorKamar: 'A-01',
        namaPenghuni: 'Alya Putri',
        noWa: '6281234567801',
        tanggalLahir: '2003-05-14',
        hargaSewa: 950000,
        statusKamar: 'Terisi',
        statusTagihan: 'Lunas',
        laporanKerusakan: 'Kunci slot pintu agak seret'
      },
      {
        nomorKamar: 'A-02',
        namaPenghuni: 'Nabila Zahra',
        noWa: '6281234567802',
        tanggalLahir: todayStr,
        hargaSewa: 950000,
        statusKamar: 'Terisi',
        statusTagihan: 'Belum Bayar',
        laporanKerusakan: 'Tidak ada keluhan'
      },
      {
        nomorKamar: 'A-03',
        namaPenghuni: '-',
        noWa: '',
        tanggalLahir: null,
        hargaSewa: 900000,
        statusKamar: 'Kosong',
        statusTagihan: 'Belum Bayar',
        laporanKerusakan: 'Tidak ada keluhan'
      },
      {
        nomorKamar: 'B-01',
        namaPenghuni: 'Rizky Ramadhan',
        noWa: '6281234567804',
        tanggalLahir: '2002-09-20',
        hargaSewa: 1100000,
        statusKamar: 'Terisi',
        statusTagihan: 'Lunas',
        laporanKerusakan: 'Tidak ada keluhan'
      },
      {
        nomorKamar: 'B-02',
        namaPenghuni: 'Salsa Maharani',
        noWa: '6281234567805',
        tanggalLahir: todayStr,
        hargaSewa: 1100000,
        statusKamar: 'Terisi',
        statusTagihan: 'Lunas',
        laporanKerusakan: 'Tidak ada keluhan'
      }
    ];

    for (const item of sampleRooms) {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      });
    }
    await fetchRooms();
    setActivePage('dashboard');
  };

  const handleClearAll = async () => {
    if (!window.confirm('Yakin ingin menghapus SEMUA data kamar di database?')) return;
    for (const r of safeRooms) {
      await fetch(`${API_URL}/${r._id}`, { method: 'DELETE' });
    }
    fetchRooms();
  };

  const handleSaveRoom = async (roomData) => {
    try {
      const url = editingRoom ? `${API_URL}/${editingRoom._id}` : API_URL;
      const method = editingRoom ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(roomData)
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        alert(
          `Gagal menyimpan kamar: ${
            result.message || result.error || 'Nomor kamar sudah terdaftar atau data belum lengkap'
          }`
        );
        return;
      }

      alert(editingRoom ? 'Perubahan kamar berhasil disimpan!' : 'Kamar baru berhasil ditambahkan!');
      setEditingRoom(null);
      await fetchRooms();
    } catch (err) {
      alert('Tidak dapat terhubung ke server backend (port 5000). Pastikan terminal backend menyala.');
      console.error('Gagal menyimpan kamar:', err);
    }
  };

  const handleQuickUpdate = async (id, patchData) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patchData)
      });
      if (res.ok) fetchRooms();
    } catch (err) {
      console.error('Gagal update cepat:', err);
    }
  };

  const handleDeleteRoom = async (id, nomorKamar) => {
    if (!window.confirm(`Yakin ingin menghapus data Kamar ${nomorKamar}?`)) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (res.ok) fetchRooms();
    } catch (err) {
      console.error('Gagal menghapus kamar:', err);
    }
  };

  const complaintCount = safeRooms.filter(
    (r) => r.laporanKerusakan && r.laporanKerusakan !== 'Tidak ada keluhan'
  ).length;

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
      <div className="sidebar-brand">
          <h2>KOSDIGITAL</h2>
          <span className="brand-eyebrow">MANAJEMEN KOS</span>
        </div>

        <nav className="sidebar-menu">
          <button
            type="button"
            className={`side-link ${activePage === 'dashboard' ? 'active' : ''}`}
            onClick={() => {
              setEditingRoom(null);
              setActivePage('dashboard');
            }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M12 13l3-3M21 12a9 9 0 1 0-18 0" />
            </svg>
            <span>Dashboard</span>
          </button>

          <button
            type="button"
            className={`side-link ${activePage === 'kamar' ? 'active' : ''}`}
            onClick={() => setActivePage('kamar')}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M3 7v11m0-4h18m0 4v-8a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v4" />
            </svg>
            <span>Kamar</span>
          </button>

          <button
            type="button"
            className={`side-link ${activePage === 'keuangan' ? 'active' : ''}`}
            onClick={() => {
              setEditingRoom(null);
              setActivePage('keuangan');
            }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <rect x="2" y="5" width="20" height="14" rx="3" />
              <path d="M16 12h.01" />
            </svg>
            <span>Keuangan</span>
          </button>

          <button
            type="button"
            className={`side-link ${activePage === 'keluhan' ? 'active' : ''}`}
            onClick={() => {
              setEditingRoom(null);
              setActivePage('keluhan');
            }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span>Keluhan {complaintCount > 0 ? `(${complaintCount})` : ''}</span>
          </button>

          <button
            type="button"
            className={`side-link ${activePage === 'pengaturan' ? 'active' : ''}`}
            onClick={() => {
              setEditingRoom(null);
              setActivePage('pengaturan');
            }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            <span>Pengaturan</span>
          </button>
        </nav>

        <div className="sidebar-profile-pill">
          <div className="profile-avatar">NO</div>
          <span>Nasswa Ovita</span>
        </div>
      </aside>

      <div className="content-area">
        <Navbar rooms={safeRooms} />

        <main className="main-content">
          {activePage === 'dashboard' && (
            <section>
              {loading ? (
                <p className="empty-state">Memuat prioritas hunian...</p>
              ) : safeRooms.length === 0 ? (
                <div className="empty-state">
                  <p style={{ marginBottom: '16px' }}>
                    Belum ada kamar tersimpan di database. Isi 5 kamar contoh otomatis atau tambah di menu Kamar:
                  </p>
                  <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button type="button" className="btn-satin-lavender" onClick={handleSeedDemo}>
                      + Isi 5 Data Kamar Contoh
                    </button>
                    <button type="button" className="btn-pill-outline" onClick={() => setActivePage('kamar')}>
                      Buka Menu Kamar
                    </button>
                  </div>
                </div>
              ) : urgentRooms.length === 0 ? (
                <div className="empty-state">
                  <h3 style={{ fontFamily: 'var(--serif-display)', color: 'var(--plum-deep)', marginBottom: '6px' }}>
                    Semua Kamar Terkendali ✨
                  </h3>
                  <p style={{ marginBottom: '16px' }}>
                    Tidak ada tagihan tertunggak maupun laporan kerusakan saat ini. Lihat seluruh daftar kamar di menu Kamar.
                  </p>
                  <button type="button" className="btn-pill-outline" onClick={() => setActivePage('kamar')}>
                    Lihat Semua Kamar ({safeRooms.length})
                  </button>
                </div>
              ) : (
                <div className="arch-three-grid">
                  {urgentRooms.map((room) => (
                    <RoomCard
                      key={room._id}
                      room={room}
                      onOpenDetail={(r) => setDetailRoomId(r._id)}
                      onQuickUpdate={handleQuickUpdate}
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {activePage === 'kamar' && (
            <RoomForm
              rooms={safeRooms}
              onSubmit={handleSaveRoom}
              editingRoom={editingRoom}
              onStartEdit={(r) => setEditingRoom(r)}
              onCancelEdit={() => setEditingRoom(null)}
              onDelete={handleDeleteRoom}
              onQuickUpdate={handleQuickUpdate}
            />
          )}

          {(activePage === 'keuangan' ||
            activePage === 'keluhan' ||
            activePage === 'pengaturan') && (
            <FinanceReport
              mode={activePage}
              rooms={safeRooms}
              onQuickUpdate={handleQuickUpdate}
              onSeedDemo={handleSeedDemo}
              onClearAll={handleClearAll}
            />
          )}
        </main>
      </div>

      <RoomDetailModal
        room={detailRoom}
        onClose={() => setDetailRoomId(null)}
        onEdit={(r) => {
          setEditingRoom(r);
          setActivePage('kamar');
        }}
        onDelete={handleDeleteRoom}
        onQuickUpdate={handleQuickUpdate}
      />
    </div>
  );
}