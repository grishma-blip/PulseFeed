import React, { useState, useEffect } from 'react';
import { CandlestickChart } from './CandlestickChart';

const WATCHLIST = [
  { sym: 'NDX',  price: 18204.50, base: 18204.50, pct: +0.45, up: true  },
  { sym: 'BTC',  price: 67200.00, base: 67200.00, pct: +1.24, up: true  },
  { sym: 'ETH',  price:  3450.20, base:  3450.20, pct: +0.88, up: true  },
  { sym: 'SPX',  price:  5240.30, base:  5240.30, pct: +0.18, up: true  },
  { sym: 'GOLD', price:  2348.20, base:  2348.20, pct: -0.32, up: false },
  { sym: 'VIX',  price:    13.42, base:    13.42, pct: -2.11, up: false },
];

const CHART_SYMS = ['NDX', 'BTC', 'ETH', 'SPX'];

const STATS = [
  { val: '40+',    label: 'Exchanges' },
  { val: '8.4M',   label: 'Events/sec' },
  { val: '11ms',   label: 'p99 latency' },
  { val: '99.99%', label: 'Uptime' },
];

export function Hero({ onGetStarted }) {
  const [watchlist, setWatchlist] = useState(WATCHLIST);
  const [activeIdx, setActiveIdx] = useState(0);
  const [time, setTime] = useState(new Date());

  // Simulate live price updates
  useEffect(() => {
    const iv = setInterval(() => {
      setWatchlist(prev => prev.map(item => {
        const volatility = item.sym === 'BTC' ? 0.0012 : item.sym === 'ETH' ? 0.001 : 0.0006;
        const delta = (Math.random() - 0.48) * item.base * volatility;
        const newPrice = Math.max(item.price + delta, 0.01);
        const newPct = ((newPrice - item.base) / item.base) * 100;
        return { ...item, price: newPrice, pct: newPct, up: newPct >= 0 };
      }));
      setTime(new Date());
    }, 1400);
    return () => clearInterval(iv);
  }, []);

  const activeItem = watchlist[activeIdx] || watchlist[0];

  const formatPrice = (p, sym) => {
    if (sym === 'VIX') return p.toFixed(2);
    if (p > 1000) return p.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return p.toFixed(2);
  };

  return (
    <>
      {/* ── HERO SECTION ── */}
      <section className="hero" style={{ paddingBottom: 0 }}>
        {/* Backgrounds */}
        <div className="hero-dot-grid" />
        <div className="hero-blob hero-blob-blue" />
        <div className="hero-blob hero-blob-purple" />
        <div className="hero-blob hero-blob-cyan" />

        <div className="wrap hero-grid" style={{ paddingBottom: '80px', alignItems: 'flex-start' }}>

          {/* ── LEFT: Copy ── */}
          <div style={{ position: 'relative', zIndex: 2 }}>

            {/* Pill badge */}
            <div className="hero-pill">
              <span className="hero-pill-badge">NEW</span>
              <span className="hero-pill-text">
                <span className="dot-live" style={{ display: 'inline-block', marginRight: '6px' }} />
                AI signals live across 42 exchanges
              </span>
            </div>

            {/* Headline */}
            <h1 className="hero-title disp">
              Market intelligence,{' '}
              <span className="gradient-text">at the speed of price.</span>
            </h1>

            <p className="hero-desc">
              Investerr ingests live order flow from 40+ global exchanges and turns it into
              algo-ready signals, portfolio guidance, and real-time risk exposure —{' '}
              <strong style={{ color: 'var(--hi)', fontWeight: 600 }}>before the candle closes.</strong>
            </p>

            {/* CTAs */}
            <div className="hero-ctas">
              <button
                className="btn btn-primary"
                onClick={onGetStarted}
                style={{ padding: '14px 26px', fontSize: '14px', borderRadius: '10px', gap: '8px' }}
              >
                Start free trial
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
              <button
                className="btn btn-ghost"
                onClick={onGetStarted}
                style={{ padding: '14px 26px', fontSize: '14px', borderRadius: '10px' }}
              >
                View live demo →
              </button>
            </div>

            {/* Social proof */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '28px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {['#2563EB','#7C3AED','#0891B2','#059669','#D97706'].map((c, i) => (
                  <div
                    key={i}
                    style={{
                      width: 30, height: 30, borderRadius: '50%',
                      background: c, border: '2px solid #fff',
                      marginLeft: i > 0 ? '-9px' : 0,
                      fontSize: '11px', color: '#fff', fontWeight: 700,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
                    }}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontSize: '13px', color: 'var(--hi)', fontWeight: 600 }}>
                  14,000+ traders
                </div>
                <div style={{ display: 'flex', gap: '2px', marginTop: '2px' }}>
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill="#F59E0B" stroke="none">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                  ))}
                  <span style={{ fontSize: '11px', color: 'var(--dim)', marginLeft: '4px' }}>4.9/5</span>
                </div>
              </div>
              <div style={{ width: '1px', height: '32px', background: 'var(--line)', margin: '0 4px' }} />
              {['SOC 2', 'ISO 27001'].map(badge => (
                <div
                  key={badge}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    fontSize: '11px', color: 'var(--lo)', background: 'var(--surface2)',
                    padding: '4px 10px', borderRadius: '999px', border: '1px solid var(--line)',
                  }}
                >
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="var(--gain)" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  {badge}
                </div>
              ))}
            </div>

            {/* Stats strip */}
            <div className="hero-stats">
              {STATS.map((s, i) => (
                <div key={i} className="hero-stat-item">
                  <b>{s.val}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Terminal preview card ── */}
          <div style={{ position: 'relative', zIndex: 2, paddingTop: '8px' }}>
            <div className="hero-terminal">

              {/* Mac title bar */}
              <div className="hero-terminal-bar">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div className="terminal-dots">
                    <div className="terminal-dot" style={{ background: '#FF5F57' }} />
                    <div className="terminal-dot" style={{ background: '#FEBC2E' }} />
                    <div className="terminal-dot" style={{ background: '#28C840' }} />
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '11px', color: 'var(--lo)', fontWeight: 600 }}>
                    Investerr Terminal · {activeItem.sym}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--gain)', animation: 'ping 1.6s infinite' }} />
                  <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--gain)', fontFamily: "'JetBrains Mono',monospace" }}>LIVE</span>
                  <span style={{ fontSize: '10px', color: 'var(--dim)', fontFamily: "'JetBrains Mono',monospace", marginLeft: '6px' }}>
                    {time.toTimeString().slice(0,8)} EST
                  </span>
                </div>
              </div>

              {/* Symbol tabs */}
              <div style={{ display: 'flex', borderBottom: '1px solid var(--line2)', background: 'var(--surface2)', padding: '0 12px' }}>
                {CHART_SYMS.map((sym, i) => (
                  <button
                    key={sym}
                    onClick={() => setActiveIdx(i)}
                    style={{
                      padding: '8px 13px', fontSize: '12px',
                      fontWeight: activeIdx === i ? 700 : 500,
                      color: activeIdx === i ? 'var(--accent)' : 'var(--lo)',
                      border: 'none', background: 'none',
                      borderBottom: activeIdx === i ? '2px solid var(--accent)' : '2px solid transparent',
                      cursor: 'pointer', transition: 'all 0.15s',
                      fontFamily: "'JetBrains Mono',monospace",
                    }}
                  >
                    {sym}
                  </button>
                ))}
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px', paddingRight: '4px' }}>
                  {['1m','5m','1h'].map(tf => (
                    <span
                      key={tf}
                      style={{
                        fontSize: '10px', color: tf === '5m' ? 'var(--accent)' : 'var(--dim)',
                        fontFamily: "'JetBrains Mono',monospace", cursor: 'pointer', padding: '2px 5px',
                        borderRadius: '4px', background: tf === '5m' ? 'var(--accent-soft)' : 'transparent',
                      }}
                    >
                      {tf}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price header */}
              <div style={{ padding: '12px 14px 6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface)' }}>
                <div>
                  <div style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontSize: '26px', fontWeight: 800, color: 'var(--hi)', letterSpacing: '-0.5px',
                    lineHeight: 1,
                  }}>
                    {formatPrice(activeItem.price, activeItem.sym)}
                  </div>
                  <span style={{
                    fontSize: '12px',
                    color: activeItem.up ? 'var(--gain)' : 'var(--loss)',
                    fontWeight: 600, fontFamily: "'JetBrains Mono',monospace",
                    marginTop: '4px', display: 'block',
                  }}>
                    {activeItem.up ? '▲' : '▼'} {activeItem.pct >= 0 ? '+' : ''}{activeItem.pct.toFixed(2)}% today
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[
                    { label: 'P&L', val: '+$4,281', up: true },
                    { label: 'Win%', val: '68.4%', up: true },
                  ].map((s, i) => (
                    <div key={i} style={{
                      background: 'var(--surface2)', border: '1px solid var(--line2)',
                      borderRadius: '8px', padding: '6px 10px', textAlign: 'center',
                    }}>
                      <div style={{ fontSize: '13px', fontWeight: 700, fontFamily: "'JetBrains Mono',monospace", color: 'var(--gain)' }}>{s.val}</div>
                      <div style={{ fontSize: '9px', color: 'var(--dim)', marginTop: '2px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart */}
              <div style={{ padding: '0 6px', background: 'var(--surface)' }}>
                <CandlestickChart height={175} symbol={activeItem.sym} />
              </div>

              {/* Watchlist */}
              <div style={{ borderTop: '1px solid var(--line2)', background: 'var(--surface)' }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '8px 14px 4px',
                }}>
                  <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Watchlist
                  </span>
                  <span style={{ fontSize: '10px', color: 'var(--gain)', fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>
                    {watchlist.filter(w => w.up).length}/{watchlist.length} ▲
                  </span>
                </div>
                {watchlist.map((item, i) => (
                  <div
                    key={item.sym}
                    onClick={() => setActiveIdx(Math.min(i, CHART_SYMS.length - 1))}
                    style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '5px 14px', cursor: 'pointer', transition: 'background 0.12s',
                      background: i < CHART_SYMS.length && activeIdx === i ? 'var(--accent-soft)' : 'transparent',
                    }}
                    onMouseEnter={e => { if (!(i < CHART_SYMS.length && activeIdx === i)) e.currentTarget.style.background = 'var(--surface2)'; }}
                    onMouseLeave={e => { if (!(i < CHART_SYMS.length && activeIdx === i)) e.currentTarget.style.background = 'transparent'; }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: 5, height: 5, borderRadius: '50%',
                        background: item.up ? 'var(--gain)' : 'var(--loss)',
                        flexShrink: 0,
                      }} />
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '12px', fontWeight: 700, color: 'var(--hi)' }}>
                        {item.sym}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '12px', color: 'var(--hi)' }}>
                        {formatPrice(item.price, item.sym)}
                      </span>
                      <span style={{
                        fontSize: '11px', fontWeight: 600,
                        color: item.up ? 'var(--gain)' : 'var(--loss)',
                        minWidth: '56px', textAlign: 'right',
                        fontFamily: "'JetBrains Mono',monospace",
                      }}>
                        {item.pct >= 0 ? '+' : ''}{item.pct.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA footer inside terminal */}
              <div style={{
                padding: '10px 14px', borderTop: '1px solid var(--line2)',
                background: 'var(--surface2)',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <span style={{ fontSize: '11px', color: 'var(--lo)', fontFamily: "'JetBrains Mono',monospace" }}>
                  42 feeds · 8.4M events/sec
                </span>
                <button
                  onClick={onGetStarted}
                  style={{
                    background: 'var(--accent)', color: '#fff',
                    border: 'none', borderRadius: '6px', padding: '6px 14px',
                    fontSize: '11px', fontWeight: 700, cursor: 'pointer',
                    fontFamily: "'JetBrains Mono',monospace",
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#1d51d4'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  Open Terminal →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUSTED BY STRIP ── */}
      <div className="trusted-by">
        <div className="trusted-label">Trusted by traders on 42 global exchanges</div>
        <div style={{ overflow: 'hidden' }}>
          <div className="trusted-track">
            {[...['NYSE','NASDAQ','LSE','BSE','NSE','TSX','ASX','DAX','NIKKEI','EURONEXT','SGX','HKEX','CME','CBOE','ICE','BATS','MOEX','SZSE'],
              ...['NYSE','NASDAQ','LSE','BSE','NSE','TSX','ASX','DAX','NIKKEI','EURONEXT','SGX','HKEX','CME','CBOE','ICE','BATS','MOEX','SZSE'],
            ].map((ex, i) => (
              <div key={i} className="trusted-item">
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--gain)', flexShrink: 0 }} />
                {ex}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
