export default function RoomCard({ room, onOpenDetail, onQuickUpdate }) {
  const isKosong = room.statusKamar === 'Kosong';
  const isMauKeluar = room.statusKamar === 'Mau Keluar';
  const hasKeluhan = room.laporanKerusakan && room.laporanKerusakan !== 'Tidak ada keluhan';

  const isBirthdayToday = () => {
    if (!room.tanggalLahir || isKosong) return false;
    const today = new Date();
    const bday = new Date(room.tanggalLahir);
    return today.getDate() === bday.getDate() && today.getMonth() === bday.getMonth();
  };

  const getWaLink = (type) => {
    const cleanPhone = (room.noWa || '').replace(/[^0-9]/g, '');
    if (!cleanPhone) return null;
    const nama = room.namaPenghuni && room.namaPenghuni !== '-' ? room.namaPenghuni : 'Penghuni';
    const text =
      type === 'tagihan'
        ? `Hallo Kak ${nama} ^_^\n\nSemoga sehat selalu ya. Izin mengingatkan untuk tagihan sewa Kamar ${room.nomorKamar} sebesar Rp ${Number(room.hargaSewa).toLocaleString('id-ID')} bulan ini sudah jatuh tempo. Jika sudah melakukan pembayaran boleh konfirmasi di chat ini ya. Terima kasih banyak Kak! :)`
        : `Hallo Kak ${nama} ^_^\n\nSelamat ulang tahun ya! Semoga panjang umur, sehat selalu, dilancarkan segala urusannya, dan betah terus tinggal di Kamar ${room.nomorKamar} ~`;
    return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(text)}`;
  };

  const statusClass = isKosong
    ? 'pill-kosong'
    : isMauKeluar
    ? 'pill-keluar'
    : 'pill-terisi';

  return (
    <article className="arch-room-card">
      <div className="arch-card-header">
        <h3 className="arch-room-title">Kamar {room.nomorKamar}</h3>
        <div className="arch-badges">
          <span className={`badge-pill ${statusClass}`}>{room.statusKamar}</span>
          {!isKosong && room.statusTagihan === 'Belum Bayar' && (
            <span className="badge-pill pill-belum">Belum Bayar</span>
          )}
        </div>
      </div>

      <div className="arch-data-rows">
        <div className="arch-row">
          <span>Penghuni:</span>
          <strong>{isKosong ? '-' : room.namaPenghuni}</strong>
        </div>
        <div className="arch-row">
          <span>WhatsApp:</span>
          <strong>{isKosong ? '-' : room.noWa || '-'}</strong>
        </div>
        <div className="arch-row">
          <span>Sewa/bln:</span>
          <strong>Rp {Number(room.hargaSewa).toLocaleString('id-ID')}</strong>
        </div>
        <div className="arch-row">
          <span>Tagihan:</span>
          <strong className={!isKosong && room.statusTagihan === 'Belum Bayar' ? 'text-danger' : ''}>
            {isKosong ? '-' : room.statusTagihan}
          </strong>
        </div>
      </div>

      {(hasKeluhan || isBirthdayToday()) && (
        <div className="arch-note-box">
          {hasKeluhan && <p className="note-issue">⚠️ {room.laporanKerusakan}</p>}
          {isBirthdayToday() && (
            <div className="note-bday">
              <span>🎂 Hari ini ulang tahun {room.namaPenghuni}!</span>
              {getWaLink('ultah') && (
                <a href={getWaLink('ultah')} target="_blank" rel="noreferrer">
                  Kirim ucapan WA
                </a>
              )}
            </div>
          )}
        </div>
      )}

      <div className="arch-card-footer">
        {!isKosong && room.statusTagihan === 'Belum Bayar' && getWaLink('tagihan') ? (
          <a href={getWaLink('tagihan')} target="_blank" rel="noreferrer" className="btn-pill-soft">
            Kirim Tagihan WA
          </a>
        ) : hasKeluhan ? (
          <button
            type="button"
            className="btn-pill-soft"
            onClick={() => onQuickUpdate(room._id, { laporanKerusakan: 'Tidak ada keluhan' })}
          >
            Bereskan Keluhan
          </button>
        ) : (
          <button type="button" className="btn-pill-soft" onClick={() => onOpenDetail(room)}>
            Kelola Kamar
          </button>
        )}

        <button type="button" className="btn-pill-outline" onClick={() => onOpenDetail(room)}>
          Detail
        </button>
      </div>
    </article>
  );
}

export function RoomDetailModal({ room, onClose, onEdit, onDelete, onQuickUpdate }) {
  if (!room) return null;

  const isKosong = room.statusKamar === 'Kosong';
  const hasKeluhan = room.laporanKerusakan && room.laporanKerusakan !== 'Tidak ada keluhan';

  const isBirthdayToday = () => {
    if (!room.tanggalLahir || isKosong) return false;
    const today = new Date();
    const bday = new Date(room.tanggalLahir);
    return today.getDate() === bday.getDate() && today.getMonth() === bday.getMonth();
  };

  const getWaLink = (type) => {
    const cleanPhone = (room.noWa || '').replace(/[^0-9]/g, '');
    if (!cleanPhone) return null;
    const nama = room.namaPenghuni && room.namaPenghuni !== '-' ? room.namaPenghuni : 'Penghuni';
    const text =
      type === 'tagihan'
        ? `Hallo Kak ${nama} ^_^\n\nSemoga sehat selalu ya. Izin mengingatkan untuk tagihan sewa Kamar ${room.nomorKamar} sebesar Rp ${Number(room.hargaSewa).toLocaleString('id-ID')} bulan ini sudah jatuh tempo. Jika sudah melakukan pembayaran boleh konfirmasi di chat ini ya. Terima kasih banyak Kak! :)`
        : `Hallo Kak ${nama} ^_^\n\nSelamat ulang tahun ya! Semoga panjang umur, sehat selalu, dilancarkan segala urusannya, dan betah terus tinggal di Kamar ${room.nomorKamar} ~`;
    return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-arch-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Tutup">
          ×
        </button>

        <div className="modal-header">
          <span className="section-eyebrow">DETAIL HUNIAN</span>
          <h3>Kamar {room.nomorKamar}</h3>
        </div>

        <div className="modal-info-list">
          <div className="info-line">
            <span>Penghuni:</span>
            <strong>{isKosong ? '-' : room.namaPenghuni}</strong>
          </div>
          <div className="info-line">
            <span>WhatsApp:</span>
            <strong>{isKosong ? '-' : room.noWa || '-'}</strong>
          </div>
          <div className="info-line">
            <span>Sewa Bulanan:</span>
            <strong>Rp {Number(room.hargaSewa).toLocaleString('id-ID')}</strong>
          </div>
          <div className="info-line">
            <span>Status Hunian:</span>
            <strong>{room.statusKamar}</strong>
          </div>
          <div className="info-line">
            <span>Status Tagihan:</span>
            <strong>{isKosong ? '-' : room.statusTagihan}</strong>
          </div>
          <div className="info-line">
            <span>Tanggal Lahir:</span>
            <strong>
              {!isKosong && room.tanggalLahir
                ? new Date(room.tanggalLahir).toLocaleDateString('id-ID')
                : '-'}
            </strong>
          </div>
        </div>

        <div className="modal-note-section">
          <span>Laporan Kerusakan:</span>
          <p>{room.laporanKerusakan}</p>
        </div>

        <div className="modal-actions-grid">
          {!isKosong && isBirthdayToday() && getWaLink('ultah') && (
            <a href={getWaLink('ultah')} target="_blank" rel="noreferrer" className="btn-satin-mint">
              Kirim Ucapan WA
            </a>
          )}

          {!isKosong && getWaLink('tagihan') && (
            <a href={getWaLink('tagihan')} target="_blank" rel="noreferrer" className="btn-satin-lavender">
              Kirim Tagihan WA
            </a>
          )}

          {!isKosong && room.statusTagihan === 'Belum Bayar' && (
            <button
              type="button"
              className="btn-pill-soft"
              onClick={() => {
                onQuickUpdate(room._id, { statusTagihan: 'Lunas' });
                onClose();
              }}
            >
              ✓ Tandai Sudah Lunas
            </button>
          )}

          {hasKeluhan && (
            <button
              type="button"
              className="btn-pill-soft"
              onClick={() => {
                onQuickUpdate(room._id, { laporanKerusakan: 'Tidak ada keluhan' });
                onClose();
              }}
            >
              🛠️ Bereskan Keluhan
            </button>
          )}

          <button
            type="button"
            className="btn-pill-outline"
            onClick={() => {
              onClose();
              onEdit(room);
            }}
          >
            Edit Data Kamar
          </button>

          <button
            type="button"
            className="btn-pill-danger"
            onClick={() => {
              onClose();
              onDelete(room._id, room.nomorKamar);
            }}
          >
            Hapus Kamar
          </button>
        </div>
      </div>
    </div>
  );
}