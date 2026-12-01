export default function FilterBar({ filter, setFilter, rooms }) {
  const tabs = [
    { key: 'Semua', label: `Semua (${rooms.length})` },
    { key: 'Kosong', label: `Kosong (${rooms.filter((r) => r.statusKamar === 'Kosong').length})` },
    { key: 'Terisi', label: `Terisi (${rooms.filter((r) => r.statusKamar === 'Terisi').length})` },
    { key: 'Mau Keluar', label: `Mau Keluar (${rooms.filter((r) => r.statusKamar === 'Mau Keluar').length})` },
    { key: 'Belum Bayar', label: `Belum Bayar (${rooms.filter((r) => r.statusKamar !== 'Kosong' && r.statusTagihan === 'Belum Bayar').length})` }
  ];

  return (
    <div className="filter-bar">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          className={`filter-btn ${filter === tab.key ? 'active' : ''}`}
          onClick={() => setFilter(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}