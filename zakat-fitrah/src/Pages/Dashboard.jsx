import { useEffect, useState, useMemo } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../services/firebase';

/* ── Design tokens ── */
const t = {
  gold:        '#C9922B',
  goldLight:   '#F5E6C8',
  goldPale:    '#FDF8EE',
  teal:        '#1A6B5A',
  tealMid:     '#2D9A7F',
  tealLight:   '#E1F5EE',
  cream:       '#FDFAF5',
  ink:         '#1C1A17',
  inkMuted:    '#6B6458',
  border:      'rgba(201,146,43,0.2)',
  borderStrong:'rgba(201,146,43,0.4)',
  white:       '#ffffff',
  amber:       '#9B6A10',
  amberLight:  '#FFF3DC',
};

if (!document.getElementById('zakat-fonts')) {
  const link = document.createElement('link');
  link.id   = 'zakat-fonts';
  link.rel  = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=DM+Sans:wght@300;400;500&display=swap';
  document.head.appendChild(link);
}

/* ── Styles ── */
const S = {
  page: { fontFamily: "'DM Sans', sans-serif", background: t.cream, minHeight: '100vh', color: t.ink },

  /* NAV */
  nav: {
    background: t.teal, padding: '0 28px', height: 58,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    borderBottom: `3px solid ${t.gold}`, position: 'sticky', top: 0, zIndex: 100,
  },
  navBrand:     { fontFamily: "'Playfair Display', serif", fontSize: 20, color: t.white },
  navBrandSpan: { color: t.gold },
  navTab: {
    padding: '8px 18px', borderRadius: 6, fontSize: 13, fontWeight: 500,
    background: 'rgba(255,255,255,0.12)', color: t.white,
    display: 'inline-flex', alignItems: 'center', gap: 5,
  },

  /* HEADER */
  header: { background: t.teal, padding: '28px 28px 32px', position: 'relative', overflow: 'hidden' },
  headerLabel: { fontSize: 11, fontWeight: 500, letterSpacing: '2px', color: t.gold, textTransform: 'uppercase', marginBottom: 6 },
  headerTitle: { fontFamily: "'Playfair Display', serif", fontSize: 26, color: t.white, fontWeight: 500, position: 'relative', zIndex: 1 },
  headerSub:   { fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 4, position: 'relative', zIndex: 1 },

  body: { padding: '24px 28px 48px' },

  /* STAT CARDS */
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 20 },
  statCard: { background: t.white, border: `0.5px solid ${t.border}`, borderRadius: 10, padding: '16px 18px' },
  statLabel: { fontSize: 11, color: t.inkMuted, fontWeight: 400, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '1px' },
  statVal:   { fontFamily: "'Playfair Display', serif", fontSize: 22, color: t.ink, fontWeight: 500 },
  statSub:   { fontSize: 11, color: t.teal, marginTop: 4 },

  /* PANEL */
  panel: { background: t.white, border: `0.5px solid ${t.border}`, borderRadius: 12, overflow: 'hidden' },
  panelHead: {
    padding: '14px 18px', borderBottom: `0.5px solid ${t.border}`,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10,
  },
  panelTitle: {
    fontSize: 11, fontWeight: 500, letterSpacing: '1.5px', color: t.gold,
    textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 7,
  },

  /* FILTER BAR */
  filterBar: { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' },
  filterInput: {
    height: 30, border: `0.5px solid ${t.border}`, borderRadius: 6,
    padding: '0 10px', fontSize: 12, fontFamily: "'DM Sans', sans-serif",
    outline: 'none', background: '#FDFBF8', width: 160, color: t.ink,
  },
  filterSelect: {
    height: 30, border: `0.5px solid ${t.border}`, borderRadius: 6,
    padding: '0 8px', fontSize: 12, fontFamily: "'DM Sans', sans-serif",
    background: '#FDFBF8', color: t.ink, outline: 'none', cursor: 'pointer',
  },
  clearBtn: {
    height: 30, padding: '0 12px', border: `0.5px solid ${t.border}`,
    borderRadius: 6, background: t.white, fontSize: 12, color: t.inkMuted,
    fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', whiteSpace: 'nowrap',
  },

  /* TABLE */
  table:    { width: '100%', borderCollapse: 'collapse', fontSize: '12.5px' },
  tHead:    { textAlign: 'left', padding: '9px 18px', fontSize: 11, fontWeight: 500, color: t.inkMuted, background: '#FDFBF8', borderBottom: `0.5px solid ${t.border}` },
  tCell:    { padding: '10px 18px', borderBottom: `0.5px solid ${t.border}`, color: t.ink, verticalAlign: 'middle' },
  tCellLast:{ padding: '10px 18px', color: t.ink, verticalAlign: 'middle' },
  avatar:   {
    width: 28, height: 28, borderRadius: '50%', background: t.tealLight,
    color: t.teal, fontSize: 11, fontWeight: 500,
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    marginRight: 8, verticalAlign: 'middle', flexShrink: 0,
  },

  /* STATUS PILL */
  pillPaid:    { display: 'inline-block', fontSize: 11, padding: '2px 9px', borderRadius: 20, background: t.tealLight, color: t.teal, fontWeight: 500 },
  pillPending: { display: 'inline-block', fontSize: 11, padding: '2px 9px', borderRadius: 20, background: t.amberLight, color: t.amber, fontWeight: 500 },

  /* EMPTY STATE */
  empty: { padding: '36px 18px', textAlign: 'center', color: t.inkMuted, fontSize: 13 },

  /* PAGINATION */
  pagination: { padding: '10px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `0.5px solid ${t.border}` },
  pageInfo:   { fontSize: 12, color: t.inkMuted },
  pageBtns:   { display: 'flex', gap: 6 },
  pageBtn: {
    height: 28, width: 28, border: `0.5px solid ${t.border}`, borderRadius: 6,
    background: t.white, cursor: 'pointer', fontSize: 12,
    fontFamily: "'DM Sans', sans-serif", display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  pageBtnActive: { borderColor: t.teal, background: t.teal, color: t.white },
  pageBtnDisabled: { opacity: 0.4, cursor: 'not-allowed' },

  /* SORT INDICATOR */
  sortBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 500, color: t.inkMuted, fontFamily: "'DM Sans', sans-serif" },
};

/* ── Icons ── */
const IconShield = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={t.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const IconSearch = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={t.inkMuted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const IconSort = ({ dir }) => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    {dir === 'asc'  && <polyline points="18 15 12 9 6 15" />}
    {dir === 'desc' && <polyline points="6 9 12 15 18 9" />}
    {!dir && <><polyline points="18 15 12 9 6 15" opacity="0.35"/><polyline points="6 17 12 23 18 17" opacity="0.35"/></>}
  </svg>
);
const IconRefresh = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={t.teal} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
);
const IconUsers = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.teal} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const IconCoins = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.teal} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/>
    <path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>
  </svg>
);
const IconZakat = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.gold} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);

const PAGE_SIZE = 8;

export default function Dashboard() {
  const [data, setData]             = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState('');
  const [statusFilter, setStatus]   = useState('all');
  const [methodFilter, setMethod]   = useState('all');
  const [sortKey, setSortKey]       = useState('createdAt');
  const [sortDir, setSortDir]       = useState('desc');
  const [page, setPage]             = useState(1);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, 'muzakki'));
      const result = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setData(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /* ── Derived stats (always from full data) ── */
  const totalZakat  = data.reduce((s, d) => s + (d.zakatAmount || 0), 0);
  const totalWealth = data.reduce((s, d) => s + (d.wealth     || 0), 0);

  /* ── Unique payment methods for filter dropdown ── */
  const methods = useMemo(() => {
    const set = new Set(data.map(d => d.paymentMethod).filter(Boolean));
    return ['all', ...set];
  }, [data]);

  /* ── Filter + sort pipeline ── */
  const filtered = useMemo(() => {
    let rows = [...data];

    /* search by name */
    if (search.trim()) {
      const q = search.toLowerCase();
      rows = rows.filter(r => (r.name || '').toLowerCase().includes(q));
    }

    /* status filter */
    if (statusFilter !== 'all') {
      rows = rows.filter(r => (r.status || 'Paid') === statusFilter);
    }

    /* payment method filter */
    if (methodFilter !== 'all') {
      rows = rows.filter(r => r.paymentMethod === methodFilter);
    }

    /* sort */
    rows.sort((a, b) => {
      let va, vb;
      if (sortKey === 'name') {
        va = (a.name || '').toLowerCase();
        vb = (b.name || '').toLowerCase();
        return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      }
      if (sortKey === 'wealth') {
        va = a.wealth || 0; vb = b.wealth || 0;
      } else if (sortKey === 'zakatAmount') {
        va = a.zakatAmount || 0; vb = b.zakatAmount || 0;
      } else {
        /* createdAt — Firestore Timestamp or Date */
        va = a.createdAt?.toMillis?.() ?? new Date(a.createdAt).getTime() ?? 0;
        vb = b.createdAt?.toMillis?.() ?? new Date(b.createdAt).getTime() ?? 0;
      }
      return sortDir === 'asc' ? va - vb : vb - va;
    });

    return rows;
  }, [data, search, statusFilter, methodFilter, sortKey, sortDir]);

  /* ── Pagination ── */
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage   = Math.min(page, totalPages);
  const paged      = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
    setPage(1);
  };

  const clearFilters = () => {
    setSearch(''); setStatus('all'); setMethod('all');
    setSortKey('createdAt'); setSortDir('desc'); setPage(1);
  };

  const hasFilters = search || statusFilter !== 'all' || methodFilter !== 'all';

  const formatRp = (n) => `Rp ${Math.round(n || 0).toLocaleString('id-ID')}`;
  const initials = (name) => (name || '?').split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const dateStr  = (ts) => {
    if (!ts) return '—';
    const d = ts.toDate?.() ?? new Date(ts);
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  /* column defs */
  const COLS = [
    { key: 'name',        label: 'Muzakki',          sortable: true  },
    { key: 'wealth',      label: 'Total Harta',      sortable: true  },
    { key: 'zakatAmount', label: 'Zakat (2,5%)',     sortable: true  },
    { key: 'paymentMethod',label: 'Metode',          sortable: false },
    { key: 'status',      label: 'Status',           sortable: false },
    { key: 'createdAt',   label: 'Tanggal',          sortable: true  },
  ];

  return (
    <div style={S.page}>

      {/* NAV */}
      <nav style={S.nav}>
        <span style={S.navBrand}>Zakat<span style={S.navBrandSpan}>Online</span></span>
        <span style={S.navTab}><IconShield /> Admin</span>
      </nav>

      {/* HEADER */}
      <div style={S.header}>
        <div style={{ position:'absolute', top:-40, right:-40, width:200, height:200, borderRadius:'50%', border:'40px solid rgba(201,146,43,0.15)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:-60, right:80, width:140, height:140, borderRadius:'50%', border:'30px solid rgba(255,255,255,0.06)', pointerEvents:'none' }} />
        <div style={S.headerLabel}>Panel Administrasi</div>
        <div style={S.headerTitle}>Dashboard Zakat</div>
        <div style={S.headerSub}>Data Muzakki &amp; Rekapitulasi Pembayaran</div>
      </div>

      <div style={S.body}>

        {/* STAT CARDS */}
        <div style={S.statsRow}>
          <div style={S.statCard}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
              <IconUsers />
              <div style={S.statLabel}>Total Muzakki</div>
            </div>
            <div style={S.statVal}>{data.length}</div>
            <div style={S.statSub}>orang terdaftar</div>
          </div>
          <div style={S.statCard}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
              <IconCoins />
              <div style={S.statLabel}>Total Harta</div>
            </div>
            <div style={{ ...S.statVal, fontSize: totalWealth > 1e12 ? 16 : 22 }}>
              {formatRp(totalWealth)}
            </div>
            <div style={S.statSub}>akumulasi harta muzakki</div>
          </div>
          <div style={S.statCard}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
              <IconZakat />
              <div style={{ ...S.statLabel, color: t.amber }}>Total Zakat</div>
            </div>
            <div style={{ ...S.statVal, color: t.teal, fontSize: totalZakat > 1e11 ? 16 : 22 }}>
              {formatRp(totalZakat)}
            </div>
            <div style={S.statSub}>terkumpul</div>
          </div>
        </div>

        {/* DATA TABLE PANEL */}
        <div style={S.panel}>

          {/* PANEL HEAD + FILTER BAR */}
          <div style={S.panelHead}>
            <div style={S.panelTitle}>
              <IconShield /> Data Pembayaran
            </div>

            <div style={S.filterBar}>

              {/* Search */}
              <div style={{ position:'relative', display:'flex', alignItems:'center' }}>
                <span style={{ position:'absolute', left:8, pointerEvents:'none', display:'flex' }}>
                  <IconSearch />
                </span>
                <input
                  style={{ ...S.filterInput, paddingLeft: 28 }}
                  type="text"
                  placeholder="Cari nama muzakki…"
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1); }}
                />
              </div>

              {/* Status filter */}
              <select
                style={S.filterSelect}
                value={statusFilter}
                onChange={e => { setStatus(e.target.value); setPage(1); }}
              >
                <option value="all">Semua Status</option>
                <option value="Paid">Lunas</option>
                <option value="Pending">Pending</option>
              </select>

              {/* Method filter */}
              <select
                style={S.filterSelect}
                value={methodFilter}
                onChange={e => { setMethod(e.target.value); setPage(1); }}
              >
                <option value="all">Semua Metode</option>
                {methods.filter(m => m !== 'all').map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>

              {/* Refresh */}
              <button style={{ ...S.clearBtn, display:'flex', alignItems:'center', gap:5, color: t.teal, borderColor: t.tealLight, background: t.tealLight }} onClick={fetchData}>
                <IconRefresh /> Refresh
              </button>

              {/* Clear filters */}
              {hasFilters && (
                <button style={S.clearBtn} onClick={clearFilters}>✕ Reset</button>
              )}
            </div>
          </div>

          {/* RESULT COUNT */}
          {hasFilters && (
            <div style={{ padding:'8px 18px', fontSize:12, color: t.inkMuted, borderBottom:`0.5px solid ${t.border}`, background: t.goldPale }}>
              Menampilkan <strong>{filtered.length}</strong> dari <strong>{data.length}</strong> data
            </div>
          )}

          {/* TABLE */}
          {loading ? (
            <div style={S.empty}>Memuat data…</div>
          ) : paged.length === 0 ? (
            <div style={S.empty}>
              {hasFilters ? 'Tidak ada data yang sesuai filter.' : 'Belum ada data pembayaran.'}
            </div>
          ) : (
            <table style={S.table}>
              <thead>
                <tr>
                  {COLS.map(col => (
                    <th key={col.key} style={S.tHead}>
                      {col.sortable ? (
                        <button style={S.sortBtn} onClick={() => toggleSort(col.key)}>
                          {col.label}
                          <IconSort dir={sortKey === col.key ? sortDir : null} />
                        </button>
                      ) : col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paged.map((item, idx) => {
                  const isLast  = idx === paged.length - 1;
                  const isPaid  = (item.status || 'Paid') === 'Paid';
                  return (
                    <tr key={item.id}
                      onMouseEnter={e => e.currentTarget.style.background = t.goldPale}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={isLast ? S.tCellLast : S.tCell}>
                        <span style={S.avatar}>{initials(item.name)}</span>
                        {item.name || '—'}
                      </td>
                      <td style={isLast ? S.tCellLast : S.tCell}>
                        {formatRp(item.wealth)}
                      </td>
                      <td style={isLast ? S.tCellLast : S.tCell}>
                        {formatRp(item.zakatAmount)}
                      </td>
                      <td style={isLast ? S.tCellLast : S.tCell}>
                        {item.paymentMethod || '—'}
                      </td>
                      <td style={isLast ? S.tCellLast : S.tCell}>
                        <span style={isPaid ? S.pillPaid : S.pillPending}>
                          {isPaid ? '✓ Lunas' : '⏳ Pending'}
                        </span>
                      </td>
                      <td style={isLast ? S.tCellLast : S.tCell}>
                        {dateStr(item.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {/* PAGINATION */}
          {!loading && filtered.length > PAGE_SIZE && (
            <div style={S.pagination}>
              <div style={S.pageInfo}>
                {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} dari {filtered.length} data
              </div>
              <div style={S.pageBtns}>
                <button
                  style={{ ...S.pageBtn, ...(safePage === 1 ? S.pageBtnDisabled : {}) }}
                  disabled={safePage === 1}
                  onClick={() => setPage(p => p - 1)}
                >‹</button>

                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(p => p === 1 || p === totalPages || Math.abs(p - safePage) <= 1)
                  .reduce((acc, p, i, arr) => {
                    if (i > 0 && p - arr[i - 1] > 1) acc.push('…');
                    acc.push(p);
                    return acc;
                  }, [])
                  .map((p, i) =>
                    p === '…'
                      ? <span key={`e${i}`} style={{ ...S.pageBtn, cursor:'default', border:'none' }}>…</span>
                      : <button
                          key={p}
                          style={{ ...S.pageBtn, ...(p === safePage ? S.pageBtnActive : {}) }}
                          onClick={() => setPage(p)}
                        >{p}</button>
                  )
                }

                <button
                  style={{ ...S.pageBtn, ...(safePage === totalPages ? S.pageBtnDisabled : {}) }}
                  disabled={safePage === totalPages}
                  onClick={() => setPage(p => p + 1)}
                >›</button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
