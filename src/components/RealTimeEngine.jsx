import React, { useState, useEffect, useRef } from 'react';
import { CandlestickChart } from './CandlestickChart';

const SYMBOLS = ['NDX', 'BTC', 'ETH', 'SPX', 'TSLA', 'AAPL'];

const BASE = { NDX: 18200, BTC: 67200, ETH: 3512, SPX: 5240, TSLA: 248, AAPL: 194 };

function rnd(n, d = 2) { return parseFloat((n + (Math.random() - 0.5) * n * 0.001).toFixed(d)); }

function generateOrderBook(mid) {
  const bids = Array.from({ length: 8 }, (_, i) => ({
    price: (mid - i * 0.25 - Math.random() * 0.1).toFixed(2),
    size: (Math.random() * 4 + 0.2).toFixed(3),
  }));
  const asks = Array.from({ length: 8 }, (_, i) => ({
    price: (mid + i * 0.25 + Math.random() * 0.1).toFixed(2),
    size: (Math.random() * 4 + 0.2).toFixed(3),
  }));
  return { bids, asks };
}

function generateTrades(mid) {
  return Array.from({ length: 10 }, (_, i) => {
    const side = Math.random() > 0.5 ? 'BUY' : 'SELL';
    const t = new Date(Date.now() - i * 8000);
    const hh = String(t.getHours()).padStart(2, '0');
    const mm = String(t.getMinutes()).padStart(2, '0');
    const ss = String(t.getSeconds()).padStart(2, '0');
    return {
      time: `${hh}:${mm}:${ss}`,
      side,
      price: (mid + (Math.random() - 0.5) * 2).toFixed(2),
      size: (Math.random() * 3 + 0.1).toFixed(3),
    };
  });
}

export function RealTimeEngine() {
  const [activeSym, setActiveSym] = useState('NDX');
  const [prices, setPrices] = useState(() =>
    Object.fromEntries(SYMBOLS.map(s => [s, { price: BASE[s], change: 0, pct: 0 }]))
  );
  const [book, setBook] = useState(() => generateOrderBook(BASE['NDX']));
  const [trades, setTrades] = useState(() => generateTrades(BASE['NDX']));
  const [scannerRows, setScannerRows] = useState([
    { sym: 'NVDA', price: '874.15', chg: '+4.21%', vol: '42.3M', signal: 'BUY' },
    { sym: 'META', price: '512.44', chg: '+1.88%', vol: '18.9M', signal: 'BUY' },
    { sym: 'MSFT', price: '431.20', chg: '-0.34%', vol: '12.1M', signal: 'HOLD' },
    { sym: 'AMZN', price: '192.80', chg: '+0.91%', vol: '31.5M', signal: 'BUY' },
    { sym: 'GOOGL', price: '178.35', chg: '-1.02%', vol: '9.8M',  signal: 'SELL' },
    { sym: 'NFLX', price: '624.70', chg: '+2.55%', vol: '6.2M',  signal: 'BUY' },
  ]);

  useEffect(() => {
    const iv = setInterval(() => {
      setPrices(prev => {
        const next = { ...prev };
        SYMBOLS.forEach(s => {
          const old = prev[s].price;
          const newP = rnd(old, s === 'ETH' || s === 'BTC' ? 2 : 2);
          const change = newP - BASE[s];
          next[s] = { price: newP, change: change.toFixed(2), pct: ((change / BASE[s]) * 100).toFixed(2) };
        });
        return next;
      });
      setBook(generateOrderBook(BASE[activeSym]));
      setTrades(generateTrades(BASE[activeSym]));
    }, 1500);
    return () => clearInterval(iv);
  }, [activeSym]);

  const cur = prices[activeSym];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

      {/* Top Symbol Ticker Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '10px' }}>
        {SYMBOLS.map(sym => {
          const p = prices[sym];
          const isActive = sym === activeSym;
          const up = parseFloat(p.pct) >= 0;
          return (
            <button
              key={sym}
              onClick={() => setActiveSym(sym)}
              style={{
                padding: '12px 10px',
                borderRadius: '10px',
                border: isActive ? '2px solid var(--accent)' : '1px solid var(--line)',
                background: isActive ? 'var(--accent-soft)' : 'var(--surface)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s',
                boxShadow: isActive ? '0 2px 10px rgba(37,99,235,0.12)' : 'none',
              }}
            >
              <div style={{ fontSize: '11px', fontWeight: 700, color: isActive ? 'var(--accent)' : 'var(--hi)', marginBottom: '5px' }}>{sym}</div>
              <div style={{ fontSize: '14px', fontWeight: 700, fontFamily: "'JetBrains Mono',monospace", color: 'var(--hi)' }}>
                {p.price.toLocaleString()}
              </div>
              <div style={{ fontSize: '11px', color: up ? 'var(--gain)' : 'var(--loss)', marginTop: '3px', fontWeight: 600 }}>
                {up ? '▲' : '▼'} {Math.abs(p.pct)}%
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Chart + Order Book Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '16px' }}>

        {/* Candlestick Chart Card */}
        <div className="dash-card">
          <div className="dash-card-head">
            <div className="dash-card-title">
              <span>{activeSym} — Candlestick Chart</span>
              <span className="stat-chip neutral">1m</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '18px', fontWeight: 700, color: 'var(--hi)' }}>
                {cur.price.toLocaleString()}
              </span>
              <span className={`stat-chip ${parseFloat(cur.pct) >= 0 ? 'up' : 'down'}`}>
                {parseFloat(cur.pct) >= 0 ? '+' : ''}{cur.pct}%
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--gain)', animation: 'ping 1.4s infinite', position: 'relative' }} />
                <span style={{ fontSize: '11px', color: 'var(--gain)', fontWeight: 600 }}>LIVE</span>
              </div>
            </div>
          </div>
          <div style={{ padding: '12px 16px 8px' }}>
            <CandlestickChart height={230} symbol={activeSym} />
          </div>
          {/* Volume mini bars */}
          <div style={{ padding: '0 16px 14px', display: 'flex', alignItems: 'flex-end', gap: '2px', height: '36px' }}>
            {Array.from({ length: 60 }, (_, i) => {
              const h = Math.random() * 28 + 4;
              const isUp = Math.random() > 0.45;
              return (
                <div key={i} style={{
                  flex: 1, height: `${h}px`,
                  background: isUp ? 'rgba(5,150,105,0.35)' : 'rgba(220,38,38,0.35)',
                  borderRadius: '1px'
                }} />
              );
            })}
          </div>
        </div>

        {/* Order Book */}
        <div className="dash-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="dash-card-head">
            <div className="dash-card-title">Live Order Book</div>
            <span style={{ fontSize: '11px', color: 'var(--dim)' }}>{activeSym}/USD</span>
          </div>
          <div style={{ padding: '0', flex: 1, overflow: 'hidden' }}>
            {/* Asks */}
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
              <thead>
                <tr>
                  <th style={{ padding: '6px 12px', textAlign: 'left', color: 'var(--dim)', fontSize: '10px', textTransform: 'uppercase', background: 'var(--surface2)', borderBottom: '1px solid var(--line2)' }}>Ask Price</th>
                  <th style={{ padding: '6px 12px', textAlign: 'right', color: 'var(--dim)', fontSize: '10px', textTransform: 'uppercase', background: 'var(--surface2)', borderBottom: '1px solid var(--line2)' }}>Size</th>
                </tr>
              </thead>
              <tbody>
                {book.asks.slice(0,6).reverse().map((row, i) => (
                  <tr key={i}>
                    <td style={{ padding: '5px 12px', color: 'var(--loss)', fontFamily: "'JetBrains Mono',monospace", fontSize: '12px', borderBottom: '1px solid var(--line2)' }}>{row.price}</td>
                    <td style={{ padding: '5px 12px', textAlign: 'right', color: 'var(--lo)', fontFamily: "'JetBrains Mono',monospace", fontSize: '11px', borderBottom: '1px solid var(--line2)' }}>{row.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Spread */}
            <div style={{ padding: '6px 12px', background: 'var(--surface3)', borderTop: '1px solid var(--line2)', borderBottom: '1px solid var(--line2)', textAlign: 'center', fontSize: '11px', color: 'var(--lo)' }}>
              <span style={{ fontFamily: "'JetBrains Mono',monospace" }}>Spread: <b style={{ color: 'var(--hi)' }}>0.25</b></span>
            </div>

            {/* Bids */}
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
              <tbody>
                {book.bids.slice(0,6).map((row, i) => (
                  <tr key={i}>
                    <td style={{ padding: '5px 12px', color: 'var(--gain)', fontFamily: "'JetBrains Mono',monospace", fontSize: '12px', borderBottom: '1px solid var(--line2)' }}>{row.price}</td>
                    <td style={{ padding: '5px 12px', textAlign: 'right', color: 'var(--lo)', fontFamily: "'JetBrains Mono',monospace", fontSize: '11px', borderBottom: '1px solid var(--line2)' }}>{row.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Trades + Market Scanner */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

        {/* Recent Trades */}
        <div className="dash-card">
          <div className="dash-card-head">
            <div className="dash-card-title">Recent Trades — {activeSym}</div>
            <span className="stat-chip neutral mono" style={{ fontSize: '10px' }}>REAL-TIME</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Side</th>
                  <th style={{ textAlign: 'right' }}>Price</th>
                  <th style={{ textAlign: 'right' }}>Size</th>
                </tr>
              </thead>
              <tbody>
                {trades.map((t, i) => (
                  <tr key={i}>
                    <td className="mono" style={{ color: 'var(--lo)', fontSize: '11px' }}>{t.time}</td>
                    <td><span className={`tag ${t.side === 'BUY' ? 'tag-buy' : 'tag-sell'}`}>{t.side}</span></td>
                    <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 600, color: t.side === 'BUY' ? 'var(--gain)' : 'var(--loss)' }}>{t.price}</td>
                    <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", color: 'var(--lo)' }}>{t.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Market Scanner */}
        <div className="dash-card">
          <div className="dash-card-head">
            <div className="dash-card-title">Market Scanner — Top Movers</div>
            <span className="stat-chip up" style={{ fontSize: '10px' }}>AI SIGNALS</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th style={{ textAlign: 'right' }}>Price</th>
                  <th style={{ textAlign: 'right' }}>Change</th>
                  <th style={{ textAlign: 'right' }}>Volume</th>
                  <th style={{ textAlign: 'center' }}>Signal</th>
                </tr>
              </thead>
              <tbody>
                {scannerRows.map((row, i) => {
                  const up = row.chg.startsWith('+');
                  return (
                    <tr key={i}>
                      <td style={{ fontWeight: 700, color: 'var(--hi)' }}>{row.sym}</td>
                      <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace" }}>{row.price}</td>
                      <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", color: up ? 'var(--gain)' : 'var(--loss)', fontWeight: 600 }}>{row.chg}</td>
                      <td style={{ textAlign: 'right', color: 'var(--lo)', fontFamily: "'JetBrains Mono',monospace", fontSize: '11px' }}>{row.vol}</td>
                      <td style={{ textAlign: 'center' }}>
                        <span className={`tag ${row.signal === 'BUY' ? 'tag-buy' : row.signal === 'SELL' ? 'tag-sell' : 'tag-hold'}`}>
                          {row.signal}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
