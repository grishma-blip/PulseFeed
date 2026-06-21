import React, { useState, useEffect } from 'react';
import { CandlestickChart } from './CandlestickChart';

const STRATEGIES = [
  { id: 'macd', name: 'MACD Crossover (Trend Following)', desc: 'Long/short on MA convergence. Works in trending, volatile markets.' },
  { id: 'rsi', name: 'RSI Mean Reversion', desc: 'Buys oversold (RSI < 30), sells overbought (RSI > 70). Range-bound.' },
  { id: 'bb', name: 'Bollinger Bands Squeeze', desc: 'Enters on breakout after low-volatility consolidation.' },
  { id: 'vwap', name: 'VWAP Momentum', desc: 'Trades intraday deviations from Volume Weighted Average Price.' },
];

function generateBacktestResults(capital, leverage, lookback) {
  const trades = 80 + Math.floor(Math.random() * 60);
  const winRate = 52 + Math.random() * 20;
  const totalReturn = (Math.random() * 80 - 10).toFixed(2);
  const sharpe = (0.8 + Math.random() * 2.2).toFixed(2);
  const maxDD = -(Math.random() * 15 + 3).toFixed(2);
  const finalCapital = (capital * (1 + parseFloat(totalReturn) / 100)).toFixed(0);

  const plCurve = Array.from({ length: 60 }, (_, i) => {
    const base = (i / 59) * parseFloat(totalReturn);
    return base + (Math.random() - 0.5) * 10;
  });

  const tradeLog = Array.from({ length: 8 }, (_, i) => {
    const side = Math.random() > 0.45 ? 'LONG' : 'SHORT';
    const pnl = (Math.random() * 4000 - 1200).toFixed(0);
    const days = Math.floor(Math.random() * (lookback === '90 Days' ? 90 : lookback === '30 Days' ? 30 : 180));
    const date = new Date(Date.now() - days * 86400000);
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      sym: ['NVDA','TSLA','AAPL','META','SPY','QQQ'][Math.floor(Math.random() * 6)],
      side,
      entry: (Math.random() * 200 + 100).toFixed(2),
      exit: (Math.random() * 200 + 100).toFixed(2),
      pnl: parseInt(pnl),
    };
  });

  return { trades, winRate: winRate.toFixed(1), totalReturn, sharpe, maxDD, finalCapital, plCurve, tradeLog };
}

export function AlgoEngine() {
  const [strategy, setStrategy] = useState('macd');
  const [lookback, setLookback] = useState('90 Days');
  const [capital, setCapital] = useState(100000);
  const [leverage, setLeverage] = useState(3);
  const [results, setResults] = useState(null);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  const strat = STRATEGIES.find(s => s.id === strategy);

  const runBacktest = () => {
    setRunning(true);
    setProgress(0);
    setResults(null);
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 18 + 5;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
        setTimeout(() => {
          setResults(generateBacktestResults(capital, leverage, lookback));
          setRunning(false);
        }, 300);
      }
      setProgress(Math.min(p, 100));
    }, 180);
  };

  const minPL = results ? Math.min(...results.plCurve) : -10;
  const maxPL = results ? Math.max(...results.plCurve) : 10;
  const plRange = maxPL - minPL || 1;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

      {/* Strategy Selector */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
        {STRATEGIES.map(s => (
          <button
            key={s.id}
            onClick={() => setStrategy(s.id)}
            style={{
              padding: '14px',
              borderRadius: '10px',
              border: strategy === s.id ? '2px solid var(--accent)' : '1px solid var(--line)',
              background: strategy === s.id ? 'var(--accent-soft)' : 'var(--surface)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s',
            }}
          >
            <div style={{ fontSize: '12px', fontWeight: 700, color: strategy === s.id ? 'var(--accent)' : 'var(--hi)', marginBottom: '4px' }}>{s.name.split('(')[0].trim()}</div>
            <div style={{ fontSize: '11px', color: 'var(--lo)', lineHeight: 1.4 }}>{s.desc.slice(0, 50)}…</div>
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: '16px', alignItems: 'start' }}>

        {/* Parameter Panel */}
        <div className="dash-card">
          <div className="dash-card-head">
            <div className="dash-card-title">Backtesting Parameters</div>
          </div>
          <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--lo)', marginBottom: '6px', fontWeight: 500 }}>Strategy Algorithm</div>
              <select
                value={strategy}
                onChange={e => setStrategy(e.target.value)}
                style={{
                  width: '100%', background: 'var(--surface2)', border: '1px solid var(--line)',
                  borderRadius: '8px', padding: '10px 12px', color: 'var(--hi)', fontSize: '13px', outline: 'none',
                }}
              >
                {STRATEGIES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              <div style={{ marginTop: '6px', fontSize: '11.5px', color: 'var(--lo)' }}>{strat.desc}</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <div style={{ fontSize: '12px', color: 'var(--lo)', marginBottom: '6px', fontWeight: 500 }}>Lookback Period</div>
                <select
                  value={lookback}
                  onChange={e => setLookback(e.target.value)}
                  style={{
                    width: '100%', background: 'var(--surface2)', border: '1px solid var(--line)',
                    borderRadius: '8px', padding: '10px 12px', color: 'var(--hi)', fontSize: '13px', outline: 'none',
                  }}
                >
                  {['30 Days', '90 Days', '180 Days', '1 Year', '3 Years'].map(v =>
                    <option key={v} value={v}>{v}</option>
                  )}
                </select>
              </div>
              <div>
                <div style={{ fontSize: '12px', color: 'var(--lo)', marginBottom: '6px', fontWeight: 500 }}>Initial Capital</div>
                <input
                  type="number"
                  value={capital}
                  onChange={e => setCapital(Number(e.target.value))}
                  style={{
                    width: '100%', background: 'var(--surface2)', border: '1px solid var(--line)',
                    borderRadius: '8px', padding: '10px 12px', color: 'var(--hi)', fontSize: '13px', outline: 'none',
                  }}
                />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '12px', color: 'var(--lo)', fontWeight: 500 }}>Max Leverage</span>
                <span style={{ fontSize: '13px', fontWeight: 700, fontFamily: "'JetBrains Mono',monospace", color: 'var(--accent)' }}>{leverage}x</span>
              </div>
              <input
                type="range" min="1" max="20" value={leverage}
                onChange={e => setLeverage(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent)' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--dim)', marginTop: '3px' }}>
                <span>1x Conservative</span><span>20x Max Risk</span>
              </div>
            </div>

            <button
              onClick={runBacktest}
              disabled={running}
              style={{
                width: '100%', padding: '13px',
                background: running ? 'var(--line)' : 'var(--accent)',
                color: running ? 'var(--lo)' : '#fff',
                border: 'none', borderRadius: '9px', fontWeight: 700, fontSize: '13px',
                cursor: running ? 'not-allowed' : 'pointer',
                letterSpacing: '0.03em', transition: 'all 0.2s',
              }}
            >
              {running ? `Running Simulation… ${Math.floor(progress)}%` : 'Run Historical Backtest'}
            </button>

            {running && (
              <div>
                <div style={{ height: '4px', background: 'var(--line2)', borderRadius: '99px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${progress}%`, background: 'var(--accent)', borderRadius: '99px', transition: 'width 0.18s linear' }} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {results ? (
            <>
              {/* KPI Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
                {[
                  { label: 'Total Return', val: `${results.totalReturn > 0 ? '+' : ''}${results.totalReturn}%`, up: results.totalReturn > 0 },
                  { label: 'Sharpe Ratio', val: results.sharpe, up: parseFloat(results.sharpe) > 1 },
                  { label: 'Max Drawdown', val: `${results.maxDD}%`, up: false },
                  { label: 'Win Rate', val: `${results.winRate}%`, up: parseFloat(results.winRate) > 55 },
                ].map((m, i) => (
                  <div key={i} className="metric-mini">
                    <div className="metric-mini-label">{m.label}</div>
                    <div className="metric-mini-val" style={{ color: m.label === 'Max Drawdown' ? 'var(--loss)' : m.up ? 'var(--gain)' : 'var(--loss)', fontSize: '20px' }}>
                      {m.val}
                    </div>
                    <div className="metric-mini-sub">{m.label === 'Total Return' ? `$${parseInt(results.finalCapital).toLocaleString()} final` : m.label === 'Win Rate' ? `${results.trades} trades` : ''}</div>
                  </div>
                ))}
              </div>

              {/* P&L Curve */}
              <div className="dash-card">
                <div className="dash-card-head">
                  <div className="dash-card-title">Equity Curve (P&L)</div>
                  <span style={{ fontSize: '11px', color: 'var(--lo)' }}>{lookback} Simulation</span>
                </div>
                <div style={{ padding: '14px' }}>
                  <svg viewBox={`0 0 600 120`} width="100%" height={120} style={{ display: 'block' }}>
                    <defs>
                      <linearGradient id="plGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={results.totalReturn > 0 ? '#059669' : '#DC2626'} stopOpacity="0.25" />
                        <stop offset="100%" stopColor={results.totalReturn > 0 ? '#059669' : '#DC2626'} stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    {/* Grid */}
                    {[0,30,60,90,120].map(y => (
                      <line key={y} x1={0} y1={y} x2={600} y2={y} stroke="#E2E6ED" strokeWidth="0.8" strokeDasharray="4 4" />
                    ))}
                    {/* Zero line */}
                    <line x1={0} y1={((maxPL) / plRange) * 110 + 5} x2={600} y2={((maxPL) / plRange) * 110 + 5} stroke="#9AA4B4" strokeWidth="1" strokeDasharray="3 3" />
                    {/* Fill */}
                    <path
                      d={`M ${results.plCurve.map((v, i) => {
                        const x = (i / (results.plCurve.length - 1)) * 580 + 10;
                        const y = 5 + ((maxPL - v) / plRange) * 110;
                        return `${x},${y}`;
                      }).join(' L ')} L 590,115 L 10,115 Z`}
                      fill="url(#plGrad)"
                    />
                    {/* Line */}
                    <polyline
                      points={results.plCurve.map((v, i) => {
                        const x = (i / (results.plCurve.length - 1)) * 580 + 10;
                        const y = 5 + ((maxPL - v) / plRange) * 110;
                        return `${x},${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke={results.totalReturn > 0 ? '#059669' : '#DC2626'}
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>

              {/* Trade Log */}
              <div className="dash-card">
                <div className="dash-card-head">
                  <div className="dash-card-title">Recent Simulated Trades</div>
                  <span style={{ fontSize: '11px', color: 'var(--lo)' }}>{results.trades} total trades</span>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Date</th><th>Symbol</th><th>Direction</th>
                        <th style={{ textAlign: 'right' }}>Entry</th>
                        <th style={{ textAlign: 'right' }}>Exit</th>
                        <th style={{ textAlign: 'right' }}>P&L</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.tradeLog.map((t, i) => (
                        <tr key={i}>
                          <td style={{ color: 'var(--lo)', fontSize: '11px' }}>{t.date}</td>
                          <td style={{ fontWeight: 700 }}>{t.sym}</td>
                          <td><span className={`tag ${t.side === 'LONG' ? 'tag-buy' : 'tag-sell'}`}>{t.side}</span></td>
                          <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace" }}>${t.entry}</td>
                          <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace" }}>${t.exit}</td>
                          <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, color: t.pnl >= 0 ? 'var(--gain)' : 'var(--loss)' }}>
                            {t.pnl >= 0 ? '+' : ''}${t.pnl.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className="dash-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '320px', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 600, color: 'var(--hi)', marginBottom: '6px' }}>Configure & Run Simulation</div>
                <div style={{ fontSize: '13px', color: 'var(--lo)' }}>Set your strategy parameters and click<br />"Run Historical Backtest" to see results.</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
