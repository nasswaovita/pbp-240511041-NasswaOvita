export default function Navbar({ rooms = [] }) {
  const safeRooms = Array.isArray(rooms) ? rooms : [];
  const totalKamar = safeRooms.length;
  const terisiKamar = safeRooms.filter((r) => r.statusKamar !== 'Kosong').length;

  const totalLunas = safeRooms
    .filter((r) => r.statusKamar !== 'Kosong' && r.statusTagihan === 'Lunas')
    .reduce((sum, r) => sum + Number(r.hargaSewa || 0), 0);

  const totalPiutang = safeRooms
    .filter((r) => r.statusKamar !== 'Kosong' && r.statusTagihan === 'Belum Bayar')
    .reduce((sum, r) => sum + Number(r.hargaSewa || 0), 0);

  return (
    <header className="navbar-wrapper">
      <div className="navbar-top">
        <h1>Denah &amp; Kendali Satu Layar</h1>
        <p>Pantau status kamar, tagihan, &amp; ulang tahun penghuni.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total / Terisi</span>
          <strong className="stat-value">
            {terisiKamar}/{totalKamar} Kamar
          </strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">Lunas</span>
          <strong className="stat-value">Rp {totalLunas.toLocaleString('id-ID')}</strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">Belum Bayar</span>
          <strong className="stat-value">Rp {totalPiutang.toLocaleString('id-ID')}</strong>
        </div>
      </div>
    </header>
  );
}