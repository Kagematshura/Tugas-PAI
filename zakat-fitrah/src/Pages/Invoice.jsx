import { useLocation } from 'react-router-dom';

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
};

if (!document.getElementById('zakat-fonts')) {
  const link = document.createElement('link');
  link.id   = 'zakat-fonts';
  link.rel  = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=DM+Sans:wght@300;400;500&display=swap';
  document.head.appendChild(link);
}

/* Print styles injected once */
if (!document.getElementById('zakat-print')) {
  const style = document.createElement('style');
  style.id = 'zakat-print';
  style.textContent = `
    @media print {
      body { background: #fff !important; }
      .no-print { display: none !important; }
      .print-card { box-shadow: none !important; border: 1px solid #ccc !important; }
    }
  `;
  document.head.appendChild(style);
}

const S = {
  page: { fontFamily: "'DM Sans', sans-serif", background: t.cream, minHeight: '100vh', color: t.ink },

  nav: {
    background: t.teal, padding: '0 28px', display: 'flex',
    alignItems: 'center', justifyContent: 'space-between',
    height: 58, borderBottom: `3px solid ${t.gold}`,
  },
  navBrand:     { fontFamily: "'Playfair Display', serif", fontSize: 20, color: t.white },
  navBrandSpan: { color: t.gold },

  body: { padding: '24px 28px 48px' },

  /* INVOICE CARD */
  card: {
    background: t.white,
    border: `0.5px solid ${t.border}`,
    borderRadius: 16,
    overflow: 'hidden',
    maxWidth: 620,
    margin: '0 auto',
  },

  /* CARD HEADER */
  cardHeader: {
    background: t.teal,
    padding: '28px 28px 24px',
    position: 'relative',
    overflow: 'hidden',
  },
  cardHeaderCircle1: {
    position:'absolute', top:-30, right:-30,
    width:140, height:140, borderRadius:'50%',
    border:'28px solid rgba(201,146,43,0.2)', pointerEvents:'none',
  },
  cardHeaderCircle2: {
    position:'absolute', bottom:-50, right:60,
    width:100, height:100, borderRadius:'50%',
    border:'20px solid rgba(255,255,255,0.07)', pointerEvents:'none',
  },
  invoiceLabel: { fontSize: 11, fontWeight: 500, letterSpacing: '2px', color: t.gold, textTransform: 'uppercase', marginBottom: 6 },
  invoiceTitle: { fontFamily: "'Playfair Display', serif", fontSize: 24, color: t.white, fontWeight: 500 },
  invoiceSub:   { fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 4 },

  /* STATUS BADGE */
  badgeWrap: { marginTop: 18, display: 'flex', alignItems: 'center', gap: 10 },
  badge: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    background: 'rgba(255,255,255,0.15)', borderRadius: 20,
    padding: '5px 14px', fontSize: 12, fontWeight: 500, color: t.white,
  },
  badgeDot: { width: 7, height: 7, borderRadius: '50%', background: '#5DEBA3' },

  /* INVOICE ID */
  idBox: {
    background: t.goldPale, border: `0.5px solid ${t.borderStrong}`,
    borderRadius: 8, padding: '10px 14px', margin: '18px 24px 0',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  },
  idLabel: { fontSize: 11, color: t.inkMuted, letterSpacing: '1px', textTransform: 'uppercase' },
  idVal:   { fontSize: 12, fontWeight: 500, color: t.ink, fontFamily: 'monospace' },

  /* DETAIL ROWS */
  detailSection: { padding: '20px 24px' },
  sectionTitle: {
    fontSize: 11, fontWeight: 500, letterSpacing: '1.8px',
    color: t.gold, textTransform: 'uppercase',
    marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8,
  },
  detailRow: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
    padding: '11px 0', borderBottom: `0.5px solid ${t.border}`,
  },
  detailKey: { fontSize: 13, color: t.inkMuted },
  detailVal: { fontSize: 13, fontWeight: 500, color: t.ink, textAlign: 'right' },

  /* TOTAL */
  totalBox: {
    background: t.tealLight, borderRadius: 10,
    padding: '14px 18px', margin: '16px 0 0',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  },
  totalKey: { fontSize: 13, fontWeight: 500, color: t.teal },
  totalVal: { fontSize: 22, fontWeight: 500, fontFamily: "'Playfair Display', serif", color: t.teal },

  /* DIVIDER */
  divider: { height: '0.5px', background: t.border, margin: '0 24px' },

  /* FOOTER NOTE */
  footerNote: {
    padding: '18px 24px',
    textAlign: 'center',
    fontSize: 12,
    color: t.inkMuted,
    lineHeight: 1.6,
  },

  /* DOWNLOAD BTN */
  downloadWrap: { padding: '0 24px 24px', display: 'flex', justifyContent: 'center' },
  downloadBtn: {
    height: 44, padding: '0 28px',
    background: t.gold, color: t.white,
    border: 'none', borderRadius: 10,
    fontSize: 13, fontWeight: 500,
    fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
  },
};

const IconCheck = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const IconDownload = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);
const IconUser = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={t.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const IconCoins = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={t.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>
  </svg>
);

export default function Invoice() {
  const location = useLocation();
  const { invoiceId, name, wealth, zakatAmount, paymentMethod } = location.state || {};

  const dateStr = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div style={S.page}>

      {/* NAV */}
      <nav style={S.nav} className="no-print">
        <span style={S.navBrand}>
          Zakat<span style={S.navBrandSpan}>Online</span>
        </span>
      </nav>

      <div style={S.body}>
        <div style={S.card} className="print-card">

          {/* CARD HEADER */}
          <div style={S.cardHeader}>
            <div style={S.cardHeaderCircle1} />
            <div style={S.cardHeaderCircle2} />
            <div style={S.invoiceLabel}>Bukti Pembayaran</div>
            <div style={S.invoiceTitle}>Kwitansi Zakat</div>
            <div style={S.invoiceSub}>ZakatOnline · Lembaga Amil Zakat Kota Bandung</div>
            <div style={S.badgeWrap}>
              <div style={S.badge}>
                <div style={S.badgeDot} />
                <IconCheck />
                Pembayaran Berhasil
              </div>
            </div>
          </div>

          {/* INVOICE ID */}
          <div style={S.idBox}>
            <span style={S.idLabel}>No. Kwitansi</span>
            <span style={S.idVal}>{invoiceId || 'INV-XXXXXXXX'}</span>
          </div>

          {/* DETAIL — MUZAKKI */}
          <div style={S.detailSection}>
            <div style={S.sectionTitle}>
              <IconUser />
              Data Muzakki
            </div>

            <div style={S.detailRow}>
              <span style={S.detailKey}>Nama</span>
              <span style={S.detailVal}>{name || '—'}</span>
            </div>
            <div style={{ ...S.detailRow, borderBottom: 'none' }}>
              <span style={S.detailKey}>Tanggal</span>
              <span style={S.detailVal}>{dateStr}</span>
            </div>
          </div>

          <div style={S.divider} />

          {/* DETAIL — ZAKAT */}
          <div style={S.detailSection}>
            <div style={S.sectionTitle}>
              <IconCoins />
              Rincian Zakat
            </div>

            <div style={S.detailRow}>
              <span style={S.detailKey}>Total Harta</span>
              <span style={S.detailVal}>Rp {Number(wealth || 0).toLocaleString('id-ID')}</span>
            </div>
            <div style={S.detailRow}>
              <span style={S.detailKey}>Kadar Zakat</span>
              <span style={S.detailVal}>2,5%</span>
            </div>
            <div style={S.detailRow}>
              <span style={S.detailKey}>Metode Pembayaran</span>
              <span style={S.detailVal}>{paymentMethod || '—'}</span>
            </div>
            <div style={{ ...S.detailRow, borderBottom: 'none' }}>
              <span style={S.detailKey}>Status</span>
              <span style={{ fontSize: 12, color: t.teal, fontWeight: 500, background: t.tealLight, padding: '3px 10px', borderRadius: 20 }}>
                ✓ Lunas
              </span>
            </div>

            <div style={S.totalBox}>
              <span style={S.totalKey}>Zakat yang Dibayarkan</span>
              <span style={S.totalVal}>
                Rp {Math.round(zakatAmount || 0).toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          <div style={S.divider} />

          {/* FOOTER NOTE */}
          <div style={S.footerNote}>
            Jazākallāhu khayran atas pembayaran zakat Anda.<br />
            Semoga harta Anda senantiasa berkah dan berlipat ganda.
          </div>

          {/* DOWNLOAD BUTTON */}
          <div style={S.downloadWrap} className="no-print">
            <button style={S.downloadBtn} onClick={() => window.print()}>
              <IconDownload />
              Unduh Kwitansi
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
