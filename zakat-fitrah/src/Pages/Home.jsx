import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../services/firebase';

/* ── Design tokens (mirrors style.css variables) ── */
const t = {
  gold:       '#C9922B',
  goldLight:  '#F5E6C8',
  goldPale:   '#FDF8EE',
  teal:       '#1A6B5A',
  tealMid:    '#2D9A7F',
  tealLight:  '#E1F5EE',
  cream:      '#FDFAF5',
  ink:        '#1C1A17',
  inkMuted:   '#6B6458',
  border:     'rgba(201,146,43,0.2)',
  borderStrong: 'rgba(201,146,43,0.4)',
  white:      '#ffffff',
};

/* Google Fonts injected once */
if (!document.getElementById('zakat-fonts')) {
  const link = document.createElement('link');
  link.id = 'zakat-fonts';
  link.rel = 'stylesheet';
  link.href =
    'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=DM+Sans:wght@300;400;500&display=swap';
  document.head.appendChild(link);
}

/* ── Shared style objects ── */
const S = {
  page: {
    fontFamily: "'DM Sans', sans-serif",
    background: t.cream,
    minHeight: '100vh',
    color: t.ink,
  },

  /* NAV */
  nav: {
    background: t.teal,
    padding: '0 28px',
    display: 'flex',
    alignItems: 'center',
    height: 58,
    position: 'relative',
    borderBottom: `3px solid ${t.gold}`,
  },
  navBrand: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 20,
    color: t.white,
    letterSpacing: '0.3px',
    textDecoration: 'none',
  },
  navBrandSpan: { color: t.gold },

  /* PAGE HEADER */
  header: {
    background: t.teal,
    padding: '32px 28px 36px',
    position: 'relative',
    overflow: 'hidden',
  },
  headerLabel: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: '2px',
    color: t.gold,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  headerTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 26,
    color: t.white,
    fontWeight: 500,
    position: 'relative',
    zIndex: 1,
  },
  headerSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.55)',
    marginTop: 4,
    position: 'relative',
    zIndex: 1,
  },

  /* BODY */
  formBody: { padding: '24px 28px 40px' },

  /* SECTION CARD */
  card: {
    background: t.white,
    border: `0.5px solid ${t.border}`,
    borderRadius: 12,
    padding: '20px 22px',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: '1.8px',
    color: t.gold,
    textTransform: 'uppercase',
    marginBottom: 16,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },

  /* FIELDS */
  fieldRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 },
  fieldRowFull: { display: 'grid', gridTemplateColumns: '1fr', gap: 14, marginBottom: 14 },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: 5 },
  fieldLabel: { fontSize: 12, color: t.inkMuted, fontWeight: 400 },
  fieldInput: {
    height: 38,
    border: '0.5px solid rgba(108,100,88,0.3)',
    borderRadius: 8,
    padding: '0 12px',
    fontSize: 13.5,
    fontFamily: "'DM Sans', sans-serif",
    color: t.ink,
    background: '#FDFBF8',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
  },

  /* CALC BOX */
  calcBox: {
    background: '#FDFBF8',
    border: `0.5px solid ${t.border}`,
    borderRadius: 8,
    padding: 14,
    marginTop: 4,
  },
  calcRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: `0.5px solid ${t.border}`,
  },
  calcKey: { fontSize: 13, color: t.inkMuted },
  calcVal: { fontSize: 13, fontWeight: 500, color: t.ink },
  calcTotal: {
    background: t.tealLight,
    borderRadius: 8,
    padding: '12px 16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  calcTotalKey: { fontSize: 13, fontWeight: 500, color: t.teal },
  calcTotalVal: {
    fontSize: 20,
    fontWeight: 500,
    fontFamily: "'Playfair Display', serif",
    color: t.teal,
  },

  /* STATUS BADGE */
  statusWajib: { fontSize: 12, color: t.teal, fontWeight: 500 },
  statusBelum: { fontSize: 12, color: '#9B6A10', fontWeight: 500 },

  /* CTA */
  ctaBtn: {
    width: '100%',
    height: 46,
    background: t.teal,
    color: t.white,
    border: 'none',
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 500,
    fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer',
    marginTop: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    transition: 'opacity 0.2s',
  },
  ctaBtnDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },

  /* NISAB NOTICE */
  notice: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    background: '#FFF3DC',
    borderRadius: 8,
    padding: '10px 14px',
    marginTop: 10,
  },
  noticeText: { fontSize: 12, color: '#9B6A10', lineHeight: 1.5 },
};

/* ─────────── NISAB constant ─────────── */
const NISAB = 85_000_000; // approx Rp 85 jt (85 g gold)

export default function Home() {
  const navigate = useNavigate();

  const [name,   setName]   = useState('');
  const [wealth, setWealth] = useState('');
  const [hover,  setHover]  = useState(false);

  const wealthNum  = Number(String(wealth).replace(/\D/g, '')) || 0;
  const isWajib    = wealthNum >= NISAB;
  const zakat      = wealthNum * 0.025;

  /* Format input as thousand-separator while typing */
  const handleWealth = (e) => {
    const raw = e.target.value.replace(/\D/g, '');
    setWealth(raw ? Number(raw).toLocaleString('id-ID') : '');
  };

  const proceedPayment = () => {
    if (!name || !wealthNum) return;
    navigate('/payment', {
      state: { name, wealth: wealthNum, zakatAmount: zakat },
    });
  };

  const canProceed = name.trim() && wealthNum > 0;

  return (
    <div style={S.page}>

      {/* ── NAV ── */}
      <nav style={S.nav}>
        <span style={S.navBrand}>
          Zakat<span style={S.navBrandSpan}>Online</span>
        </span>
      </nav>

      {/* ── PAGE HEADER ── */}
      <div style={S.header}>
        {/* decorative circles */}
        <div style={{
          position: 'absolute', top: -40, right: -40,
          width: 200, height: 200, borderRadius: '50%',
          border: '40px solid rgba(201,146,43,0.15)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: -60, right: 80,
          width: 140, height: 140, borderRadius: '50%',
          border: '30px solid rgba(255,255,255,0.06)',
          pointerEvents: 'none',
        }} />
        <div style={S.headerLabel}>Tunaikan Kewajiban</div>
        <div style={S.headerTitle}>Zakat Maal Calculator</div>
        <div style={S.headerSub}>Hitung &amp; Bayar Zakat Anda dengan Mudah</div>
      </div>

      {/* ── FORM BODY ── */}
      <div style={S.formBody}>

        {/* DATA DIRI */}
        <div style={S.card}>
          <div style={S.sectionTitle}>
            {/* simple SVG icon — no icon font dependency */}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
              stroke={t.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            Data Diri
          </div>

          <div style={S.fieldRowFull}>
            <div style={S.fieldGroup}>
              <div style={S.fieldLabel}>Nama Lengkap</div>
              <input
                style={S.fieldInput}
                type="text"
                placeholder="Nama"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={(e) => { e.target.style.borderColor = t.tealMid; e.target.style.background = t.white; }}
                onBlur={(e)  => { e.target.style.borderColor = 'rgba(108,100,88,0.3)'; e.target.style.background = '#FDFBF8'; }}
              />
            </div>
          </div>
        </div>

        {/* PERHITUNGAN HARTA */}
        <div style={S.card}>
          <div style={S.sectionTitle}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
              stroke={t.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
            </svg>
            Perhitungan Harta
          </div>

          <div style={S.fieldRowFull}>
            <div style={S.fieldGroup}>
              <div style={S.fieldLabel}>Total Harta (Rp)</div>
              <input
                style={S.fieldInput}
                type="text"
                inputMode="numeric"
                placeholder="0"
                value={wealth}
                onChange={handleWealth}
                onFocus={(e) => { e.target.style.borderColor = t.tealMid; e.target.style.background = t.white; }}
                onBlur={(e)  => { e.target.style.borderColor = 'rgba(108,100,88,0.3)'; e.target.style.background = '#FDFBF8'; }}
              />
            </div>
          </div>

          {/* Calc summary box */}
          <div style={S.calcBox}>
            <div style={S.calcRow}>
              <span style={S.calcKey}>Total Harta</span>
              <span style={S.calcVal}>Rp {wealthNum.toLocaleString('id-ID')}</span>
            </div>
            <div style={{ ...S.calcRow, borderBottom: 'none' }}>
              <span style={S.calcKey}>Nisab (85g emas)</span>
              <span style={S.calcVal}>Rp {NISAB.toLocaleString('id-ID')}</span>
            </div>
            <div style={{ ...S.calcRow, borderBottom: 'none' }}>
              <span style={S.calcKey}>Status</span>
              {wealthNum > 0
                ? isWajib
                  ? <span style={S.statusWajib}>✓ Wajib Zakat</span>
                  : <span style={S.statusBelum}>✗ Belum Wajib Zakat</span>
                : <span style={{ fontSize: 12, color: t.inkMuted }}>—</span>
              }
            </div>

            <div style={S.calcTotal}>
              <span style={S.calcTotalKey}>Zakat 2,5%</span>
              <span style={S.calcTotalVal}>
                Rp {zakat.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
              </span>
            </div>
          </div>

          {/* Nisab info notice */}
          {wealthNum > 0 && !isWajib && (
            <div style={S.notice}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="#9B6A10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <div style={S.noticeText}>
                Harta Anda belum mencapai nisab. Zakat mal wajib apabila total harta ≥{' '}
                <strong>Rp {NISAB.toLocaleString('id-ID')}</strong>.
              </div>
            </div>
          )}
        </div>

        {/* CTA */}
        <button
          style={{
            ...S.ctaBtn,
            ...((!canProceed || hover) ? {} : {}),
            ...(!canProceed ? S.ctaBtnDisabled : {}),
            ...(hover && canProceed ? { opacity: 0.88 } : {}),
          }}
          disabled={!canProceed}
          onClick={proceedPayment}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
          Bayar Zakat Sekarang
        </button>

      </div>
    </div>
  );
}
