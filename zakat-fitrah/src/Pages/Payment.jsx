import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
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
};

if (!document.getElementById('zakat-fonts')) {
  const link = document.createElement('link');
  link.id   = 'zakat-fonts';
  link.rel  = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=DM+Sans:wght@300;400;500&display=swap';
  document.head.appendChild(link);
}

const S = {
  page: { fontFamily: "'DM Sans', sans-serif", background: t.cream, minHeight: '100vh', color: t.ink },

  nav: {
    background: t.teal, padding: '0 28px', display: 'flex',
    alignItems: 'center', justifyContent: 'space-between',
    height: 58, borderBottom: `3px solid ${t.gold}`,
  },
  navBrand: { fontFamily: "'Playfair Display', serif", fontSize: 20, color: t.white, letterSpacing: '0.3px' },
  navBrandSpan: { color: t.gold },

  header: { background: t.teal, padding: '32px 28px 36px', position: 'relative', overflow: 'hidden' },
  headerLabel: { fontSize: 11, fontWeight: 500, letterSpacing: '2px', color: t.gold, textTransform: 'uppercase', marginBottom: 6 },
  headerTitle: { fontFamily: "'Playfair Display', serif", fontSize: 26, color: t.white, fontWeight: 500, position: 'relative', zIndex: 1 },
  headerSub:   { fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 4, position: 'relative', zIndex: 1 },

  /* STEP INDICATOR */
  steps: { padding: '20px 28px 0', display: 'flex' },
  step:  { flex: 1, display: 'flex', alignItems: 'center', gap: 10, position: 'relative' },
  stepNumBase: {
    width: 32, height: 32, borderRadius: '50%', border: `1.5px solid ${t.borderStrong}`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 13, fontWeight: 500, color: t.inkMuted, background: t.white,
    flexShrink: 0, position: 'relative', zIndex: 1,
  },
  stepNumActive: { background: t.teal, borderColor: t.teal, color: t.white },
  stepNumDone:   { background: t.tealMid, borderColor: t.tealMid, color: t.white },
  stepLabel:     { fontSize: 12, color: t.inkMuted, fontWeight: 400, lineHeight: 1.3 },
  stepLabelActive: { color: t.ink, fontWeight: 500 },

  body: { padding: '24px 28px 40px' },

  card: { background: t.white, border: `0.5px solid ${t.border}`, borderRadius: 12, padding: '20px 22px', marginBottom: 16 },
  sectionTitle: {
    fontSize: 11, fontWeight: 500, letterSpacing: '1.8px', color: t.gold,
    textTransform: 'uppercase', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8,
  },

  infoRow: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '11px 0', borderBottom: `0.5px solid ${t.border}`,
  },
  infoKey: { fontSize: 13, color: t.inkMuted },
  infoVal: { fontSize: 13, fontWeight: 500, color: t.ink },

  totalRow: {
    background: t.tealLight, borderRadius: 8, padding: '12px 16px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14,
  },
  totalKey: { fontSize: 13, fontWeight: 500, color: t.teal },
  totalVal: { fontSize: 20, fontWeight: 500, fontFamily: "'Playfair Display', serif", color: t.teal },

  /* PAYMENT METHOD CARDS */
  payGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 },
  payCard: {
    border: `1.5px solid ${t.border}`, borderRadius: 10, padding: '14px 12px',
    cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s', background: t.white,
  },
  payCardSelected: { borderColor: t.teal, background: t.tealLight },
  payCardName: { fontSize: 12, fontWeight: 500, color: t.inkMuted, marginTop: 6 },
  payCardNameSelected: { color: t.teal },

  notice: {
    display: 'flex', alignItems: 'center', gap: 10,
    background: t.tealLight, borderRadius: 8, padding: '12px 14px', marginTop: 14,
  },
  noticeText: { fontSize: 12, color: t.teal, lineHeight: 1.5 },

  ctaBtn: {
    width: '100%', height: 46, background: t.teal, color: t.white,
    border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500,
    fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginTop: 8,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  ctaBtnLoading: { opacity: 0.7, cursor: 'not-allowed' },
};

/* ── SVG Icon helpers ── */
const IconBuildingBank = ({ color = t.inkMuted }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M8 10v11M12 10v11M16 10v11M20 10v11"/>
  </svg>
);
const IconQr = ({ color = t.inkMuted }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3M17 17h3v3M14 20h3"/>
  </svg>
);
const IconWallet = ({ color = t.inkMuted }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
    <path d="M16 3H8L4 7h16l-4-4z"/><circle cx="17" cy="13" r="1"/>
  </svg>
);
const IconSend = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);
const IconInfo = ({ color }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const PAY_OPTIONS = [
  { id: 'Midtrans',  label: 'Transfer Bank', Icon: IconBuildingBank },
  { id: 'QRIS',      label: 'QRIS',          Icon: IconQr           },
  { id: 'E-Wallet',  label: 'E-Wallet',      Icon: IconWallet       },
];

const STEPS = [
  { label: 'Data\nDiri',     done: true  },
  { label: 'Jumlah\nHarta',  done: true  },
  { label: 'Metode\nBayar',  active: true },
  { label: 'Konfir-\nmasi',  done: false  },
];

export default function Payment() {
  const location = useLocation();
  const navigate  = useNavigate();
  const { name, wealth, zakatAmount } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState('Midtrans');
  const [loading, setLoading]             = useState(false);
  const [hover, setHover]                 = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/create-transaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, wealth, zakatAmount }),
      });
      const data = await response.json();

      window.snap.pay(data.token, {
        onSuccess: async (result) => {
          const docRef = await addDoc(collection(db, 'muzakki'), {
            name, wealth: Number(wealth), zakatAmount,
            paymentMethod, status: 'Paid',
            transactionResult: result, createdAt: new Date(),
          });
          navigate('/invoice', {
            state: { invoiceId: docRef.id, name, wealth, zakatAmount, paymentMethod },
          });
        },
        onPending: (result) => { console.log(result); alert('Payment Pending'); },
        onError:   (result) => { console.log(result); alert('Payment Failed'); },
        onClose:   ()       => { alert('Payment popup closed'); },
      });
    } catch (error) {
      console.error(error);
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={S.page}>

      {/* NAV */}
      <nav style={S.nav}>
        <span style={S.navBrand}>
          Zakat<span style={S.navBrandSpan}>Online</span>
        </span>
      </nav>

      {/* HEADER */}
      <div style={S.header}>
        <div style={{ position:'absolute', top:-40, right:-40, width:200, height:200, borderRadius:'50%', border:'40px solid rgba(201,146,43,0.15)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:-60, right:80, width:140, height:140, borderRadius:'50%', border:'30px solid rgba(255,255,255,0.06)', pointerEvents:'none' }} />
        <div style={S.headerLabel}>Tunaikan Kewajiban</div>
        <div style={S.headerTitle}>Pembayaran Zakat</div>
        <div style={S.headerSub}>Hitung &amp; Bayar Zakat Anda dengan Mudah</div>
      </div>

      {/* BODY */}
      <div style={S.body}>

        {/* RINGKASAN */}
        <div style={S.card}>
          <div style={S.sectionTitle}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={t.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            Ringkasan Pembayaran
          </div>

          <div style={S.infoRow}>
            <span style={S.infoKey}>Nama Muzakki</span>
            <span style={S.infoVal}>{name || '—'}</span>
          </div>
          <div style={S.infoRow}>
            <span style={S.infoKey}>Total Harta</span>
            <span style={S.infoVal}>Rp {Number(wealth || 0).toLocaleString('id-ID')}</span>
          </div>
          <div style={{ ...S.infoRow, borderBottom: 'none' }}>
            <span style={S.infoKey}>Persentase Zakat</span>
            <span style={S.infoVal}>2,5%</span>
          </div>

          <div style={S.totalRow}>
            <span style={S.totalKey}>Total Zakat yang Dibayar</span>
            <span style={S.totalVal}>
              Rp {Math.round(zakatAmount || 0).toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        {/* CTA */}
        <button
          style={{
            ...S.ctaBtn,
            ...(loading ? S.ctaBtnLoading : {}),
            ...(hover && !loading ? { opacity: 0.88 } : {}),
          }}
          disabled={loading}
          onClick={handlePayment}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <IconSend />
          {loading ? 'Memproses...' : 'Pilih Metode Pembayaran'}
        </button>

      </div>
    </div>
  );
}
