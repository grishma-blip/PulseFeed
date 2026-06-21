import React, { useState, useEffect } from 'react';
import { RealTimeEngine } from './RealTimeEngine';
import { AlgoEngine } from './AlgoEngine';
import { RiskEngine } from './RiskEngine';
import { PortfolioEngine } from './PortfolioEngine';

const LIVE_INDICES = [
  { sym: 'NDX',  val: '18,204.50', base: 18204.50, chg: '+0.45%', up: true  },
  { sym: 'BTC',  val: '67,200.00', base: 67200.00, chg: '+1.24%', up: true  },
  { sym: 'ETH',  val:  '3,450.20', base:  3450.20, chg: '+0.88%', up: true  },
  { sym: 'VIX',  val:    '13.42',  base:    13.42, chg: '-2.11%', up: false },
];

const TABS = [
  {
    id: 'realtime', label: 'Real-time Analytics', num: '01',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 010 8.48M7.76 16.24a6 6 0 010-8.48M19.07 4.93a10 10 0 010 14.14M4.93 19.07a10 10 0 010-14.14"/>
      </svg>
    ),
  },
  {
    id: 'algo', label: 'Algo Backtesting', num: '02',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
  },
  {
    id: 'risk', label: 'Risk Exposure', num: '03',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7v6c0 5 4 9 10 9s10-4 10-9V7l-10-5z"/>
        <line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    ),
  },
  {
    id: 'portfolio', label: 'Portfolio Rebalancer', num: '04',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21.21 15.89A10 10 0 118 2.83"/><path d="M22 12A10 10 0 0012 2v10z"/>
      </svg>
    ),
  },
];

export function Dashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('realtime');
  const [time, setTime] = useState(new Date());
  const [indices, setIndices] = useState(LIVE_INDICES);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      setIndices(prev => prev.map(idx => {
        const volatility = idx.sym === 'BTC' ? 0.0008 : idx.sym === 'ETH' ? 0.0007 : 0.0004;
        const delta = (Math.random() - 0.48) * idx.base * volatility;
        const newBase = idx.base + delta;
        const pctChange = ((newBase - idx.base) / idx.base) * 100 + parseFloat(idx.chg);
        const up = pctChange >= 0;
        return {
          ...idx,
          base: newBase,
          val: idx.sym === 'VIX'
            ? newBase.toFixed(2)
            : newBase.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          chg: `${up ? '+' : ''}${pctChange.toFixed(2)}%`,
          up,
        };
      }));
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  const activeTabData = TABS.find(t => t.id === activeTab);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)', color: 'var(--hi)' }}>

      {/* ── SIDEBAR ── */}
      <aside style={{
        width: '256px',
        borderRight: '1px solid var(--line)',
        background: 'var(--surface)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflowY: 'auto',
      }}>
        <div>
          {/* Logo */}
          <div style={{ padding: '18px 16px 14px', borderBottom: '1px solid var(--line2)' }}>
            <div className="logo" style={{ fontSize: '16px' }}>
              <div className="box">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3">
                  <path d="M3 12h4l3 8 4-16 3 8h4" />
                </svg>
              </div>
              <span>INVEST<span className="accent">ERR</span></span>
            </div>
            <div style={{ marginTop: '5px', fontSize: '10.5px', color: 'var(--dim)', fontFamily: "'JetBrains Mono',monospace" }}>
              Terminal v2.4 · Market Open
            </div>
          </div>

          {/* Live index strip */}
          <div style={{ padding: '10px 14px 10px', borderBottom: '1px solid var(--line2)' }}>
            <div style={{ fontSize: '9.5px', fontWeight: 700, color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '8px' }}>
              Live Indices
            </div>
            {indices.map(s => (
              <div key={s.sym} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ color: 'var(--dim)', fontFamily: "'JetBrains Mono',monospace", fontSize: '11px' }}>{s.sym}</span>
                <span style={{ fontWeight: 600, fontFamily: "'JetBrains Mono',monospace", fontSize: '11px', color: 'var(--hi)' }}>{s.val}</span>
                <span style={{
                  color: s.up ? 'var(--gain)' : 'var(--loss)',
                  fontFamily: "'JetBrains Mono',monospace", fontSize: '10.5px', fontWeight: 600,
                  minWidth: '54px', textAlign: 'right',
                }}>{s.chg}</span>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <nav style={{ padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <div style={{
              fontSize: '9.5px', fontWeight: 700, color: 'var(--dim)',
              paddingLeft: '10px', marginBottom: '6px',
              textTransform: 'uppercase', letterSpacing: '0.07em',
            }}>
              Core Engines
            </div>
            {TABS.map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    width: '100%', padding: '10px 12px', borderRadius: '8px',
                    border: isActive ? '1px solid var(--accent-border)' : '1px solid transparent',
                    background: isActive ? 'var(--accent-soft)' : 'transparent',
                    color: isActive ? 'var(--accent)' : 'var(--lo)',
                    fontSize: '13px', fontWeight: isActive ? 600 : 500,
                    cursor: 'pointer', transition: 'all 0.15s', textAlign: 'left',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'var(--surface3)';
                      e.currentTarget.style.color = 'var(--hi)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--lo)';
                    }
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                    <span style={{ opacity: isActive ? 1 : 0.7 }}>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontSize: '9.5px',
                      opacity: 0.5,
                      background: isActive ? 'rgba(37,99,235,0.12)' : 'var(--surface3)',
                      padding: '2px 6px', borderRadius: '4px',
                    }}
                  >
                    {tab.num}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar footer */}
        <div style={{ padding: '12px 14px', borderTop: '1px solid var(--line2)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: 'var(--surface2)', padding: '8px 12px',
            borderRadius: '8px', border: '1px solid var(--line2)', fontSize: '11px',
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%', background: 'var(--accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <span style={{ color: '#fff', fontWeight: 700, fontSize: '12px' }}>A</span>
            </div>
            <div>
              <div style={{ fontWeight: 600, color: 'var(--hi)', fontSize: '12px' }}>Admin User</div>
              <div style={{ color: 'var(--dim)', fontSize: '10px', fontFamily: "'JetBrains Mono',monospace" }}>admin@investerr.net</div>
            </div>
            <div style={{ marginLeft: 'auto' }}>
              <div style={{ width: 7, height: 7, background: 'var(--gain)', borderRadius: '50%' }} />
            </div>
          </div>
          <button
            onClick={onLogout}
            style={{
              width: '100%', padding: '9px', borderRadius: '8px',
              background: 'transparent', border: '1px solid var(--loss-border)',
              color: 'var(--loss)', fontSize: '12px', fontWeight: 600,
              cursor: 'pointer', transition: 'all 0.2s', display: 'flex',
              alignItems: 'center', justifyContent: 'center', gap: '6px',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--loss-soft)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
            </svg>
            Log Out Terminal
          </button>
        </div>
      </aside>

      {/* ── MAIN VIEWPORT ── */}
      <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>

        {/* Top bar */}
        <header style={{
          height: '56px', borderBottom: '1px solid var(--line)',
          background: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 24px', flexShrink: 0, gap: '16px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h1 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--hi)', margin: 0 }}>
              {activeTabData?.label}
            </h1>
            <span style={{
              background: 'var(--gain-soft)', border: '1px solid var(--gain-border)',
              color: 'var(--gain)', borderRadius: '6px',
              padding: '2px 8px', fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.05em',
              fontFamily: "'JetBrains Mono',monospace",
              display: 'flex', alignItems: 'center', gap: '5.5px'
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--gain)', display: 'inline-block' }} />
              LIVE SYNC
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '11px', fontFamily: "'JetBrains Mono',monospace" }}>
            <span style={{ color: 'var(--lo)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              MARKET: <span style={{ color: 'var(--gain)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>● OPEN</span>
            </span>
            <span style={{ color: 'var(--lo)' }}>
              UTC: <b style={{ color: 'var(--hi)' }}>{time.toUTCString().slice(17, 25)}</b>
            </span>
            <span style={{ color: 'var(--lo)' }}>
              LOCAL: <b style={{ color: 'var(--hi)' }}>{time.toTimeString().slice(0, 8)}</b>
            </span>
          </div>
        </header>

        {/* Content */}
        <div style={{ flexGrow: 1, overflowY: 'auto', padding: '24px', background: 'var(--bg)' }}>
          {activeTab === 'realtime'  && <RealTimeEngine />}
          {activeTab === 'algo'      && <AlgoEngine />}
          {activeTab === 'risk'      && <RiskEngine />}
          {activeTab === 'portfolio' && <PortfolioEngine />}
        </div>
      </div>
    </div>
  );
}
