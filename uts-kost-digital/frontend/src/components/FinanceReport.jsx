export default function FinanceReport({
  mode = 'keuangan',
  rooms = [],
  onQuickUpdate,
  onSeedDemo,
  onClearAll
}) {
  const safeRooms = Array.isArray(rooms) ? rooms : [];
  const occupiedRooms = safeRooms.filter((r) => r.statusKamar !== 'Kosong');
  const terisiCount = safeRooms.filter((r) => r.statusKamar === 'Terisi').length;
  const kosongCount = safeRooms.filter((r) => r.statusKamar === 'Kosong').length;
  const keluarCount = safeRooms.filter((r) => r.statusKamar === 'Mau Keluar').length;
  const totalRooms = Math.max(safeRooms.length, 1);

  const complaintRooms = safeRooms.filter(
    (r) => r.laporanKerusakan && r.laporanKerusakan !== 'Tidak ada keluhan'
  );

  const totalLunas = occupiedRooms
    .filter((r) => r.statusTagihan === 'Lunas')
    .reduce((sum, r) => sum + Number(r.hargaSewa || 0), 0);

  const totalPiutang = occupiedRooms
    .filter((r) => r.statusTagihan === 'Belum Bayar')
    .reduce((sum, r) => sum + Number(r.hargaSewa || 0), 0);

  const totalTagihanAll = totalLunas + totalPiutang;
  const persenLunas =
    totalTagihanAll > 0 ? Math.round((totalLunas / totalTagihanAll) * 100) : 0;

  if (mode === 'keluhan') {
    return (
      <section className="glass-panel-card">
        <div className="panel-header-row">
          <div>
            <span className="section-eyebrow">PEMELIHARAAN FASILITAS</span>
            <h2>Daftar Keluhan &amp; Kerusakan ({complaintRooms.length})</h2>
          </div>
        </div>

        {complaintRooms.length === 0 ? (
          <p className="empty-mini">Semua fasilitas kamar aman, tidak ada laporan keluhan aktif.</p>
        ) : (
          <div className="complaint-list">
            {complaintRooms.map((r) => (
              <div key={r._id} className="complaint-item">
                <div>
                  <strong>
                    Kamar {r.nomorKamar} • {r.namaPenghuni}
                  </strong>
                  <p style={{ marginTop: '4px' }}>⚠️ {r.laporanKerusakan}</p>
                </div>
                <button
                  type="button"
                  className="btn-pill-soft"
                  onClick={() => onQuickUpdate(r._id, { laporanKerusakan: 'Tidak ada keluhan' })}
                >
                  ✓ Tandai Selesai
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    );
  }

  if (mode === 'pengaturan') {
    return (
      <section className="glass-panel-card">
        <div className="panel-header-row">
          <div>
            <span className="section-eyebrow">UTILITAS SISTEM &amp; DEMO</span>
            <h2>Pengaturan KosDigital</h2>
          </div>
        </div>

        <div className="settings-grid">
          <div className="setting-box">
            <h3>Isi Data Demo Otomatis</h3>
            <p>
              Tambahkan 5 kamar contoh lengkap dengan skenario belum bayar, keluhan fasilitas, ulang tahun hari ini, dan kamar kosong.
            </p>
            <button type="button" className="btn-satin-lavender" onClick={onSeedDemo}>
              + Isi 5 Data Kamar Contoh
            </button>
          </div>

          <div className="setting-box">
            <h3>Reset Seluruh Data Kamar</h3>
            <p>
              Kosongkan semua data kamar di database MongoDB jika ingin memulai input dari awal.
            </p>
            <button type="button" className="btn-pill-danger" onClick={onClearAll}>
              Hapus Semua Data Kamar
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="kamar-page-stack">
      <section className="charts-two-col">
        <div className="arch-chart-card">
          <span className="section-eyebrow">ANALITIK PEMBAYARAN</span>
          <h3>Pemasukan vs Piutang</h3>

          <div className="donut-layout">
            <div
              className="donut-ring"
              style={{
                background: `conic-gradient(#8cc4a7 0% ${persenLunas}%, #cbbad9 ${persenLunas}% 100%)`
              }}
            >
              <div className="donut-hole">
                <strong>{persenLunas}%</strong>
                <span>Lunas</span>
              </div>
            </div>

            <div className="donut-legend">
              <div className="legend-row">
                <i className="legend-dot dot-sage" />
                <div>
                  <span>Lunas</span>
                  <strong>Rp {totalLunas.toLocaleString('id-ID')}</strong>
                </div>
              </div>
              <div className="legend-row">
                <i className="legend-dot dot-lav" />
                <div>
                  <span>Belum Bayar</span>
                  <strong>Rp {totalPiutang.toLocaleString('id-ID')}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="arch-chart-card">
          <span className="section-eyebrow">OKUPANSI HUNIAN</span>
          <h3>Status Hunian Kamar</h3>

          <div className="bars-stack">
            <div className="bar-item">
              <div className="bar-label">
                <span>Terisi</span>
                <strong>{terisiCount} Kamar</strong>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill fill-sage"
                  style={{ width: `${(terisiCount / totalRooms) * 100}%` }}
                />
              </div>
            </div>

            <div className="bar-item">
              <div className="bar-label">
                <span>Kosong</span>
                <strong>{kosongCount} Kamar</strong>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill fill-lav"
                  style={{ width: `${(kosongCount / totalRooms) * 100}%` }}
                />
              </div>
            </div>

            <div className="bar-item">
              <div className="bar-label">
                <span>Mau Keluar</span>
                <strong>{keluarCount} Kamar</strong>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill fill-amber"
                  style={{ width: `${(keluarCount / totalRooms) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="glass-panel-card">
        <div className="panel-header-row">
          <div>
            <span className="section-eyebrow">BUKU KAS BULANAN</span>
            <h2>Rekap Pembayaran Sewa</h2>
          </div>
        </div>

        {occupiedRooms.length === 0 ? (
          <p className="empty-mini">Belum ada kamar terisi untuk direkap keuangannya.</p>
        ) : (
          <div className="table-responsive">
            <table className="editorial-table">
              <thead>
                <tr>
                  <th>Kamar</th>
                  <th>Penghuni</th>
                  <th>Status Hunian</th>
                  <th>Tarif Sewa</th>
                  <th>Status Tagihan</th>
                  <th>Aksi Cepat</th>
                </tr>
              </thead>
              <tbody>
                {occupiedRooms.map((r) => (
                  <tr key={r._id}>
                    <td>
                      <strong>Kamar {r.nomorKamar}</strong>
                    </td>
                    <td>{r.namaPenghuni}</td>
                    <td>{r.statusKamar}</td>
                    <td>Rp {Number(r.hargaSewa).toLocaleString('id-ID')}</td>
                    <td>
                      <span
                        className={`badge-pill ${
                          r.statusTagihan === 'Lunas' ? 'pill-terisi' : 'pill-belum'
                        }`}
                      >
                        {r.statusTagihan}
                      </span>
                    </td>
                    <td>
                      {r.statusTagihan === 'Belum Bayar' ? (
                        <button
                          type="button"
                          className="btn-xs-soft"
                          onClick={() => onQuickUpdate(r._id, { statusTagihan: 'Lunas' })}
                        >
                          ✓ Tandai Lunas
                        </button>
                      ) : (
                        <span className="sub-rent">Terverifikasi</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}