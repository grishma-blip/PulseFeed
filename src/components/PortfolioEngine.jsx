import React, { useState, useEffect } from 'react';

const INITIAL_ASSETS = [
  { name: 'US Equities',     ticker: 'VTI',  current: 58, target: 42, value: 580000, color: '#2563EB' },
  { name: 'Fixed Income',    ticker: 'BND',  current: 14, target: 28, value: 140000, color: '#059669' },
  { name: 'Derivatives',     ticker: 'SPDW', current: 8,  target: 18, value: 80000,  color: '#D97706' },
  { name: 'Commodities',     ticker: 'GLD',  current: 10, target: 7,  value: 100000, color: '#7C3AED' },
  { name: 'Cash / MM',       ticker: 'VMFXX',current: 10, target: 5,  value: 100000, color: '#64748B' },
];

function generateOrders(assets) {
  return assets.map(a => {
    const diff = a.target - a.current;
    const action = diff > 0 ? 'BUY' : diff < 0 ? 'SELL' : 'HOLD';
    const shares = Math.abs(Math.round((diff / 100) * 10000 / (Math.random() * 100 + 50)));
    const price = (Math.random() * 200 + 50).toFixed(2);
    return { ...a, diff, action, shares, price, total: (shares * parseFloat(price)).toFixed(0) };
  });
}

export function PortfolioEngine() {
  const [assets, setAssets] = useState(INITIAL_ASSETS);
  const [rebalanced, setRebalanced] = useState(false);
  const [orders, setOrders] = useState([]);
  const [executing, setExecuting] = useState(false);
  const [execProgress, setExecProgress] = useState(0);
  const [executedOrders, setExecutedOrders] = useState([]);
  const [driftScore, setDriftScore] = useState(42.6);

  const totalValue = assets.reduce((s, a) => s + a.value, 0);

  const rebalance = () => {
    setExecuting(true);
    setExecProgress(0);
    const newOrders = generateOrders(assets);
    setOrders(newOrders);

    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 22 + 8;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
        setTimeout(() => {
          setAssets(prev => prev.map(a => ({ ...a, current: a.target })));
          setRebalanced(true);
          setExecuting(false);
          setDriftScore(2.1);
          setExecutedOrders(newOrders.filter(o => o.action !== 'HOLD').map((o, i) => ({
            ...o,
            time: new Date(Date.now() - i * 2800).toTimeString().slice(0, 8),
            status: 'FILLED',
          })));
        }, 300);
      }
      setExecProgress(Math.min(p, 100));
    }, 200);
  };

  const reset = () => {
    setAssets(INITIAL_ASSETS);
    setRebalanced(false);
    setOrders([]);
    setExecutedOrders([]);
    setDriftScore(42.6);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

      {/* Top KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
        {[
          { label: 'Portfolio Value', val: `$${(totalValue / 1000).toFixed(0)}K`, sub: '5 asset classes', color: 'var(--accent)' },
          { label: 'Drift Score', val: `${driftScore}%`, sub: rebalanced ? 'Fully rebalanced' : 'Rebalancing needed', color: driftScore > 20 ? 'var(--loss)' : 'var(--gain)' },
          { label: 'Tracking Error', val: `${(driftScore * 0.08).toFixed(2)}%`, sub: 'vs. benchmark', color: 'var(--lo)' },
          { label: 'Status', val: rebalanced ? 'BALANCED' : 'DRIFTED', sub: rebalanced ? 'All targets met' : '4 assets off-target', color: rebalanced ? 'var(--gain)' : 'var(--warn)' },
        ].map((m, i) => (
          <div key={i} className="metric-mini">
            <div className="metric-mini-label">{m.label}</div>
            <div className="metric-mini-val" style={{ color: m.color, fontSize: '20px' }}>{m.val}</div>
            <div className="metric-mini-sub">{m.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '16px', alignItems: 'start' }}>

        {/* Asset Allocation */}
        <div className="dash-card">
          <div className="dash-card-head">
            <div className="dash-card-title">Asset Allocation Suite</div>
            <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '6px',
              background: rebalanced ? 'var(--gain-soft)' : 'var(--warn-soft)',
              color: rebalanced ? 'var(--gain)' : 'var(--warn)',
              border: `1px solid ${rebalanced ? 'var(--gain-border)' : '#FDE68A'}`,
            }}>
              STATUS: {rebalanced ? 'BALANCED' : 'DRIFTED'}
            </span>
          </div>
          <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {assets.map((a, i) => {
              const diff = a.current - a.target;
              const diffAbs = Math.abs(diff);
              return (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: 10, height: 10, borderRadius: '2px', background: a.color, flexShrink: 0 }} />
                      <span style={{ fontWeight: 600, fontSize: '13px', color: 'var(--hi)' }}>{a.name}</span>
                      <span style={{ fontSize: '11px', color: 'var(--lo)', fontFamily: "'JetBrains Mono',monospace" }}>({a.ticker})</span>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '12px' }}>
                      <span style={{ color: 'var(--lo)' }}>Current: <b style={{ color: 'var(--hi)', fontFamily: "'JetBrains Mono',monospace" }}>{a.current}%</b></span>
                      <span style={{ color: 'var(--lo)' }}>Target: <b style={{ fontFamily: "'JetBrains Mono',monospace" }}>{a.target}%</b></span>
                      {diff !== 0 && (
                        <span className={`stat-chip ${diff > 0 ? 'down' : 'up'}`}>
                          {diff > 0 ? '+' : ''}{diff}%
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Dual bar: current vs target */}
                  <div style={{ position: 'relative', height: '10px', background: 'var(--line2)', borderRadius: '99px', overflow: 'hidden' }}>
                    {/* Target */}
                    <div style={{
                      position: 'absolute', height: '100%', width: `${a.target}%`,
                      background: 'var(--line)', borderRadius: '99px',
                      transition: 'width 0.8s ease',
                    }} />
                    {/* Current */}
                    <div style={{
                      position: 'absolute', height: '100%', width: `${a.current}%`,
                      background: a.color, borderRadius: '99px', opacity: 0.85,
                      transition: 'width 1.2s cubic-bezier(0.16,1,0.3,1)',
                    }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3px', fontSize: '10px', color: 'var(--dim)' }}>
                    <span>0%</span>
                    <span style={{ color: 'var(--lo)' }}>
                      ${(a.value / 1000).toFixed(0)}K allocated
                    </span>
                    <span>100%</span>
                  </div>
                </div>
              );
            })}

            <div style={{ marginTop: '4px', display: 'flex', gap: '10px' }}>
              <button
                onClick={rebalance}
                disabled={executing || rebalanced}
                style={{
                  flex: 1, padding: '13px',
                  background: rebalanced ? 'var(--gain-soft)' : 'var(--accent)',
                  color: rebalanced ? 'var(--gain)' : '#fff',
                  border: `1px solid ${rebalanced ? 'var(--gain-border)' : 'transparent'}`,
                  borderRadius: '9px', fontWeight: 700, fontSize: '13px',
                  cursor: rebalanced || executing ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {executing ? `Executing… ${Math.floor(execProgress)}%` : rebalanced ? '✓ Fully Rebalanced' : 'Rebalance to Targets'}
              </button>
              {rebalanced && (
                <button
                  onClick={reset}
                  style={{
                    padding: '13px 18px', background: 'transparent',
                    border: '1px solid var(--line)', borderRadius: '9px',
                    fontWeight: 600, fontSize: '13px', cursor: 'pointer', color: 'var(--lo)',
                    transition: 'all 0.2s',
                  }}
                >
                  Reset
                </button>
              )}
            </div>

            {executing && (
              <div>
                <div style={{ height: '4px', background: 'var(--line2)', borderRadius: '99px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${execProgress}%`, background: 'var(--accent)', borderRadius: '99px', transition: 'width 0.2s linear' }} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Pie Chart + Donut visual */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Donut Pie */}
          <div className="dash-card">
            <div className="dash-card-head">
              <div className="dash-card-title">Allocation Donut</div>
            </div>
            <div style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <svg width={110} height={110} viewBox="0 0 110 110">
                {(() => {
                  let offset = 0;
                  const total = assets.reduce((s, a) => s + a.current, 0);
                  const circ = 2 * Math.PI * 40;
                  return assets.map((a, i) => {
                    const pct = a.current / total;
                    const dash = pct * circ;
                    const el = (
                      <circle
                        key={i}
                        cx={55} cy={55} r={40}
                        fill="none"
                        stroke={a.color}
                        strokeWidth={18}
                        strokeDasharray={`${dash} ${circ}`}
                        strokeDashoffset={-offset}
                        transform="rotate(-90 55 55)"
                        style={{ transition: 'all 1s ease' }}
                      />
                    );
                    offset += dash;
                    return el;
                  });
                })()}
                <text x={55} y={50} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--hi)" fontFamily="'JetBrains Mono',monospace">${(totalValue / 1000000).toFixed(2)}M</text>
                <text x={55} y={64} textAnchor="middle" fontSize={9} fill="var(--lo)">Total Value</text>
              </svg>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', flex: 1 }}>
                {assets.map((a, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{ width: 9, height: 9, borderRadius: '2px', background: a.color }} />
                      <span style={{ color: 'var(--lo)' }}>{a.ticker}</span>
                    </div>
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 600, color: 'var(--hi)' }}>{a.current}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Rebalance Order Preview */}
          <div className="dash-card">
            <div className="dash-card-head">
              <div className="dash-card-title">{executedOrders.length > 0 ? 'Executed Orders' : 'Rebalance Preview'}</div>
            </div>
            {executedOrders.length > 0 ? (
              <div style={{ overflowX: 'auto' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Time</th><th>Action</th><th style={{ textAlign: 'right' }}>Total</th><th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {executedOrders.map((o, i) => (
                      <tr key={i}>
                        <td className="mono" style={{ fontSize: '11px', color: 'var(--lo)' }}>{o.time}</td>
                        <td>
                          <span className={`tag ${o.action === 'BUY' ? 'tag-buy' : 'tag-sell'}`}>{o.action}</span>
                          <span style={{ marginLeft: '6px', fontWeight: 600, fontSize: '12px' }}>{o.ticker}</span>
                        </td>
                        <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 600, fontSize: '12px' }}>${parseInt(o.total).toLocaleString()}</td>
                        <td><span className="tag tag-buy">FILLED</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {INITIAL_ASSETS.filter(a => a.current !== a.target).map((a, i) => {
                  const diff = a.target - a.current;
                  const action = diff > 0 ? 'BUY' : 'SELL';
                  return (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--line2)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className={`tag ${action === 'BUY' ? 'tag-buy' : 'tag-sell'}`}>{action}</span>
                        <span style={{ fontWeight: 600, fontSize: '12px' }}>{a.ticker}</span>
                      </div>
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '12px', color: diff > 0 ? 'var(--gain)' : 'var(--loss)' }}>
                        {diff > 0 ? '+' : ''}{diff}%
                      </span>
                    </div>
                  );
                })}
                <div style={{ fontSize: '11.5px', color: 'var(--lo)', marginTop: '6px', lineHeight: 1.5 }}>
                  Click "Rebalance to Targets" to execute all orders automatically.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
