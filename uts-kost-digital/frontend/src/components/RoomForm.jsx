import { useState, useEffect } from 'react';

export default function RoomForm({
  rooms = [],
  onSubmit,
  editingRoom,
  onStartEdit,
  onCancelEdit,
  onDelete,
  onQuickUpdate
}) {
  const [nomorKamar, setNomorKamar] = useState('');
  const [hargaSewa, setHargaSewa] = useState('');
  const [statusKamar, setStatusKamar] = useState('Terisi');
  const [statusTagihan, setStatusTagihan] = useState('Belum Bayar');
  const [namaPenghuni, setNamaPenghuni] = useState('');
  const [noWa, setNoWa] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState('');
  const [laporanKerusakan, setLaporanKerusakan] = useState('Tidak ada keluhan');
  const [tableFilter, setTableFilter] = useState('Semua');

  useEffect(() => {
    if (editingRoom) {
      setNomorKamar(editingRoom.nomorKamar || '');
      setHargaSewa(editingRoom.hargaSewa || '');
      setStatusKamar(editingRoom.statusKamar || 'Terisi');
      setStatusTagihan(editingRoom.statusTagihan || 'Belum Bayar');
      setNamaPenghuni(editingRoom.namaPenghuni === '-' ? '' : editingRoom.namaPenghuni || '');
      setNoWa(editingRoom.noWa || '');
      setTanggalLahir(
        editingRoom.tanggalLahir ? String(editingRoom.tanggalLahir).slice(0, 10) : ''
      );
      setLaporanKerusakan(editingRoom.laporanKerusakan || 'Tidak ada keluhan');
    } else {
      setNomorKamar('');
      setHargaSewa('');
      setStatusKamar('Terisi');
      setStatusTagihan('Belum Bayar');
      setNamaPenghuni('');
      setNoWa('');
      setTanggalLahir('');
      setLaporanKerusakan('Tidak ada keluhan');
    }
  }, [editingRoom]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const isKosong = statusKamar === 'Kosong';
    onSubmit({
      nomorKamar: nomorKamar.trim(),
      hargaSewa: Number(hargaSewa),
      statusKamar,
      statusTagihan: isKosong ? 'Belum Bayar' : statusTagihan,
      namaPenghuni: isKosong ? '-' : namaPenghuni.trim() || 'Penghuni Baru',
      noWa: isKosong ? '' : noWa.trim(),
      tanggalLahir: isKosong || !tanggalLahir ? null : tanggalLahir,
      laporanKerusakan: laporanKerusakan.trim() || 'Tidak ada keluhan'
    });
  };

  const safeRooms = Array.isArray(rooms) ? rooms : [];
  const filteredTableRooms = safeRooms.filter((r) => {
    const hasKeluhan = r.laporanKerusakan && r.laporanKerusakan !== 'Tidak ada keluhan';
    if (tableFilter === 'Kamar Kosong') return r.statusKamar === 'Kosong';
    if (tableFilter === 'Belum Bayar')
      return r.statusKamar !== 'Kosong' && r.statusTagihan === 'Belum Bayar';
    if (tableFilter === 'Ada Kerusakan') return hasKeluhan;
    return true;
  });

  const getWaTagihanLink = (r) => {
    const cleanPhone = (r.noWa || '').replace(/[^0-9]/g, '');
    if (!cleanPhone) return null;
    const nama = r.namaPenghuni && r.namaPenghuni !== '-' ? r.namaPenghuni : 'Penghuni';
    const text = `Hallo Kak ${nama} ^_^\n\nSemoga sehat selalu ya. Izin mengingatkan untuk tagihan sewa Kamar ${r.nomorKamar} sebesar Rp ${Number(r.hargaSewa).toLocaleString('id-ID')} bulan ini sudah jatuh tempo. Jika sudah melakukan pembayaran boleh konfirmasi di chat ini ya. Terima kasih banyak Kak! :)`;
    return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="kamar-page-stack">
      <section className="glass-panel-card">
        <div className="panel-header-row">
          <div>
            <span className="section-eyebrow">MANAJEMEN HUNIAN</span>
            <h2>{editingRoom ? `Edit Data Kamar ${editingRoom.nomorKamar}` : 'Tambah & Kelola Kamar'}</h2>
          </div>
          {editingRoom && (
            <button type="button" className="btn-pill-outline" onClick={onCancelEdit}>
              Batal Edit
            </button>
          )}
        </div>

        <form className="room-form-grid" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nomor Kamar *</label>
            <input
              type="text"
              required
              placeholder="Contoh: A-01"
              value={nomorKamar}
              onChange={(e) => setNomorKamar(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Harga Sewa / Bulan (Rp) *</label>
            <input
              type="number"
              required
              placeholder="Contoh: 950000"
              value={hargaSewa}
              onChange={(e) => setHargaSewa(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Status Kamar</label>
            <select value={statusKamar} onChange={(e) => setStatusKamar(e.target.value)}>
              <option value="Terisi">Terisi</option>
              <option value="Kosong">Kosong</option>
              <option value="Mau Keluar">Mau Keluar Bulan Depan</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status Tagihan</label>
            <select
              value={statusTagihan}
              disabled={statusKamar === 'Kosong'}
              onChange={(e) => setStatusTagihan(e.target.value)}
            >
              <option value="Belum Bayar">Belum Bayar</option>
              <option value="Lunas">Lunas</option>
            </select>
          </div>

          <div className="form-group">
            <label>Nama Penghuni {statusKamar !== 'Kosong' && '*'}</label>
            <input
              type="text"
              required={statusKamar !== 'Kosong'}
              disabled={statusKamar === 'Kosong'}
              placeholder={statusKamar === 'Kosong' ? 'Otomatis kosong' : 'Masukkan nama penghuni...'}
              value={namaPenghuni}
              onChange={(e) => setNamaPenghuni(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>No. WhatsApp (Format 628...)</label>
            <input
              type="text"
              disabled={statusKamar === 'Kosong'}
              placeholder="Contoh: 6281234567890"
              value={noWa}
              onChange={(e) => setNoWa(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Tanggal Lahir Penghuni</label>
            <input
              type="date"
              disabled={statusKamar === 'Kosong'}
              value={tanggalLahir}
              onChange={(e) => setTanggalLahir(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Laporan Kerusakan / Keluhan</label>
            <input
              type="text"
              placeholder="Tidak ada keluhan"
              value={laporanKerusakan}
              onChange={(e) => setLaporanKerusakan(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-satin-lavender">
              {editingRoom ? 'Simpan Perubahan' : 'Simpan Kamar'}
            </button>
          </div>
        </form>
      </section>

      <section className="glass-panel-card">
        <div className="panel-header-row">
          <div>
            <span className="section-eyebrow">INVENTARIS &amp; STATUS</span>
            <h2>Tabel Rekap Kondisi Kamar ({filteredTableRooms.length})</h2>
          </div>

          <div className="filter-pills-row">
            {['Semua', 'Kamar Kosong', 'Belum Bayar', 'Ada Kerusakan'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`filter-pill ${tableFilter === tab ? 'active' : ''}`}
                onClick={() => setTableFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {filteredTableRooms.length === 0 ? (
          <p className="empty-mini">Tidak ada kamar dalam kategori "{tableFilter}".</p>
        ) : (
          <div className="table-responsive">
            <table className="editorial-table">
              <thead>
                <tr>
                  <th>Kamar</th>
                  <th>Penghuni</th>
                  <th>Status Hunian</th>
                  <th>Tagihan</th>
                  <th>Keluhan Fasilitas</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredTableRooms.map((r) => {
                  const isKosong = r.statusKamar === 'Kosong';
                  const hasKeluhan =
                    r.laporanKerusakan && r.laporanKerusakan !== 'Tidak ada keluhan';
                  return (
                    <tr key={r._id}>
                      <td>
                        <strong>Kamar {r.nomorKamar}</strong>
                        <div className="sub-rent">
                          Rp {Number(r.hargaSewa).toLocaleString('id-ID')}/bln
                        </div>
                      </td>
                      <td>{isKosong ? '-' : r.namaPenghuni}</td>
                      <td>
                        <span
                          className={`badge-pill ${
                            isKosong
                              ? 'pill-kosong'
                              : r.statusKamar === 'Mau Keluar'
                              ? 'pill-keluar'
                              : 'pill-terisi'
                          }`}
                        >
                          {r.statusKamar}
                        </span>
                      </td>
                      <td>
                        {isKosong ? (
                          '-'
                        ) : (
                          <span
                            className={`badge-pill ${
                              r.statusTagihan === 'Lunas' ? 'pill-terisi' : 'pill-belum'
                            }`}
                          >
                            {r.statusTagihan}
                          </span>
                        )}
                      </td>
                      <td>{r.laporanKerusakan}</td>
                      <td>
                        <div className="table-actions-wrap">
                          <button
                            type="button"
                            className="btn-xs-outline"
                            onClick={() => {
                              onStartEdit(r);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                          >
                            Edit
                          </button>
                          {!isKosong && r.statusTagihan === 'Belum Bayar' && getWaTagihanLink(r) && (
                            <a
                              href={getWaTagihanLink(r)}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-xs-soft"
                            >
                              Tagih WA
                            </a>
                          )}
                          {hasKeluhan && (
                            <button
                              type="button"
                              className="btn-xs-soft"
                              onClick={() =>
                                onQuickUpdate(r._id, { laporanKerusakan: 'Tidak ada keluhan' })
                              }
                            >
                              Bereskan
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn-xs-danger"
                            onClick={() => onDelete(r._id, r.nomorKamar)}
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}