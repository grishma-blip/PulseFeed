import React, { useState, useEffect } from 'react';

function DonutGauge({ value, max, color, label, sublabel }) {
  const pct = Math.min(value / max, 1);
  const r = 36;
  const circ = 2 * Math.PI * r;
  const dash = pct * circ;

  return (
    <div style={{ textAlign: 'center' }}>
      <svg width={90} height={90} viewBox="0 0 90 90">
        <circle cx={45} cy={45} r={r} fill="none" stroke="var(--line2)" strokeWidth={10} />
        <circle
          cx={45} cy={45} r={r}
          fill="none"
          stroke={color}
          strokeWidth={10}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          transform="rotate(-90 45 45)"
          style={{ transition: 'stroke-dasharray 1s ease' }}
        />
        <text x={45} y={40} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--hi)" fontFamily="'JetBrains Mono',monospace">{value.toFixed(1)}%</text>
        <text x={45} y={55} textAnchor="middle" fontSize={9} fill="var(--lo)">{label}</text>
      </svg>
      <div style={{ fontSize: '11px', color: 'var(--lo)', marginTop: '2px' }}>{sublabel}</div>
    </div>
  );
}

const SECTOR_DATA = [
  { name: 'Technology', exposure: 38, limit: 40, risk: 'LOW' },
  { name: 'Financials', exposure: 22, limit: 30, risk: 'LOW' },
  { name: 'Healthcare', exposure: 14, limit: 20, risk: 'LOW' },
  { name: 'Consumer Disc', exposure: 12, limit: 15, risk: 'MEDIUM' },
  { name: 'Energy', exposure: 8, limit: 10, risk: 'MEDIUM' },
  { name: 'Real Estate', exposure: 6, limit: 8, risk: 'HIGH' },
];

const GREEKS = [
  { sym: 'NVDA Aug 900C', delta: '+0.62', gamma: '0.008', theta: '-12.40', vega: '+0.34', iv: '42.1%' },
  { sym: 'SPY Sep 530P', delta: '-0.38', gamma: '0.011', theta: '-8.20', vega: '+0.28', iv: '18.3%' },
  { sym: 'TSLA Jul 260C', delta: '+0.54', gamma: '0.014', theta: '-18.50', vega: '+0.51', iv: '68.7%' },
  { sym: 'AAPL Aug 200P', delta: '-0.29', gamma: '0.007', theta: '-4.80', vega: '+0.19', iv: '22.4%' },
  { sym: 'QQQ Sep 470C', delta: '+0.71', gamma: '0.005', theta: '-6.10', vega: '+0.41', iv: '20.9%' },
];

export function RiskEngine() {
  const [leverage, setLeverage] = useState(5);
  const [var95, setVar95] = useState(9.2);
  const [cvar, setCVar] = useState(13.4);
  const [marginUtil, setMarginUtil] = useState(16.4);
  const [beta, setBeta] = useState(1.12);
  const [alerts, setAlerts] = useState([
    { level: 'warn', title: 'Correlation Warning', msg: 'NDX–BTC correlation exceeds 0.78 threshold. Diversification score reduced.' },
    { level: 'alert', title: 'Volatility Spike', msg: 'VIX > 22 detected. Algo grid limits narrowed to 40% of normal exposure.' },
    { level: 'ok', title: 'Edge Replication OK', msg: 'Quorum-based edge replication validated across all 5 nodes successfully.' },
    { level: 'warn', title: 'Drawdown Proximity', msg: 'Portfolio within 2.1% of daily drawdown circuit-breaker threshold.' },
  ]);

  useEffect(() => {
    const iv = setInterval(() => {
      const base = leverage / 20;
      setVar95(parseFloat((base * 18 + Math.random() * 2).toFixed(2)));
      setCVar(parseFloat((base * 26 + Math.random() * 3).toFixed(2)));
      setMarginUtil(parseFloat((base * 33 + Math.random() * 4).toFixed(2)));
      setBeta(parseFloat((0.85 + leverage * 0.06 + Math.random() * 0.1).toFixed(2)));
    }, 2000);
    return () => clearInterval(iv);
  }, [leverage]);

  const riskColor = leverage <= 5 ? 'var(--gain)' : leverage <= 12 ? 'var(--warn)' : 'var(--loss)';
  const riskLabel = leverage <= 5 ? 'SAFE' : leverage <= 12 ? 'ELEVATED' : 'CRITICAL';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

      {/* Top Row: Leverage Simulator + KPI Gauges */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '16px' }}>

        {/* Leverage Panel */}
        <div className="dash-card">
          <div className="dash-card-head">
            <div className="dash-card-title">Risk Exposure Simulator</div>
            <span style={{
              fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '6px',
              background: leverage <= 5 ? 'var(--gain-soft)' : leverage <= 12 ? 'var(--warn-soft)' : 'var(--loss-soft)',
              color: riskColor, border: `1px solid ${leverage <= 5 ? 'var(--gain-border)' : leverage <= 12 ? '#FDE68A' : 'var(--loss-border)'}`,
            }}>
              {riskLabel}
            </span>
          </div>
          <div style={{ padding: '20px' }}>
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '13px', color: 'var(--lo)' }}>Simulate Leverage Size</span>
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '20px', fontWeight: 700, color: riskColor }}>{leverage}x</span>
              </div>
              <input
                type="range" min="1" max="20" value={leverage}
                onChange={e => setLeverage(Number(e.target.value))}
                style={{ width: '100%', accentColor: riskColor }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10.5px', color: 'var(--dim)', marginTop: '4px' }}>
                <span>1x Standard Book</span><span>20x Max Exposure</span>
              </div>
            </div>

            {/* 4 KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[
                { label: 'VaR (95% CI)', val: `${var95}%`, desc: 'Daily loss threshold', col: 'var(--loss)' },
                { label: 'CVaR (Expected Loss)', val: `${cvar}%`, desc: 'Tail risk (beyond VaR)', col: 'var(--loss)' },
                { label: 'Margin Utilization', val: `${marginUtil}%`, desc: 'Account liquidity used', col: 'var(--warn)' },
                { label: 'Portfolio Beta', val: beta, desc: 'Sensitivity to market', col: parseFloat(beta) > 1.2 ? 'var(--loss)' : 'var(--accent)' },
              ].map((m, i) => (
                <div key={i} style={{ background: 'var(--surface2)', border: '1px solid var(--line2)', borderRadius: '10px', padding: '14px' }}>
                  <div style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--dim)', marginBottom: '6px' }}>{m.label}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '22px', fontWeight: 700, color: m.col }}>{m.val}</div>
                  <div style={{ fontSize: '11px', color: 'var(--lo)', marginTop: '3px' }}>{m.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Donut Gauges */}
        <div className="dash-card">
          <div className="dash-card-head">
            <div className="dash-card-title">Portfolio Health Gauges</div>
          </div>
          <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', justifyItems: 'center' }}>
            <DonutGauge value={var95} max={30} color="var(--loss)" label="VaR" sublabel="Value at Risk" />
            <DonutGauge value={marginUtil} max={100} color="var(--warn)" label="Margin" sublabel="Utilization" />
            <DonutGauge value={parseFloat(beta) * 50} max={100} color="var(--accent)" label="Beta" sublabel={`β=${beta}`} />
          </div>
          <div style={{ padding: '0 20px 20px' }}>
            {/* Sharpe / Sortino */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div style={{ background: 'var(--surface2)', border: '1px solid var(--line2)', borderRadius: '8px', padding: '10px 14px' }}>
                <div style={{ fontSize: '10px', color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '4px' }}>Sharpe Ratio</div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '18px', fontWeight: 700, color: 'var(--accent)' }}>{(1.8 + leverage * 0.02).toFixed(2)}</div>
              </div>
              <div style={{ background: 'var(--surface2)', border: '1px solid var(--line2)', borderRadius: '8px', padding: '10px 14px' }}>
                <div style={{ fontSize: '10px', color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '4px' }}>Sortino Ratio</div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '18px', fontWeight: 700, color: 'var(--gain)' }}>{(2.2 + leverage * 0.01).toFixed(2)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Sector Exposure + Greeks */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

        {/* Sector Exposure */}
        <div className="dash-card">
          <div className="dash-card-head">
            <div className="dash-card-title">Sector Exposure Heatmap</div>
            <span style={{ fontSize: '11px', color: 'var(--lo)' }}>vs. Limit</span>
          </div>
          <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {SECTOR_DATA.map((s, i) => {
              const pct = s.exposure / s.limit;
              const col = pct > 0.85 ? 'var(--loss)' : pct > 0.7 ? 'var(--warn)' : 'var(--accent)';
              return (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '12.5px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 600, color: 'var(--hi)' }}>{s.name}</span>
                      <span className={`tag ${s.risk === 'LOW' ? 'tag-buy' : s.risk === 'MEDIUM' ? 'tag-hold' : 'tag-sell'}`}>{s.risk}</span>
                    </div>
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", color: 'var(--lo)' }}>{s.exposure}% / {s.limit}%</span>
                  </div>
                  <div style={{ height: '7px', background: 'var(--line2)', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', width: `${pct * 100}%`,
                      background: col, borderRadius: '99px',
                      transition: 'width 1s ease',
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Compliance Alerts */}
        <div className="dash-card">
          <div className="dash-card-head">
            <div className="dash-card-title">Compliance & Alerts Feed</div>
            <span className="stat-chip down" style={{ fontSize: '10px' }}>2 ACTIVE</span>
          </div>
          <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {alerts.map((a, i) => {
              const colors = {
                warn: { bg: 'var(--warn-soft)', border: '#FDE68A', icon: '#D97706', txt: 'var(--warn)' },
                alert: { bg: 'var(--loss-soft)', border: 'var(--loss-border)', icon: 'var(--loss)', txt: 'var(--loss)' },
                ok: { bg: 'var(--gain-soft)', border: 'var(--gain-border)', icon: 'var(--gain)', txt: 'var(--gain)' },
              };
              const c = colors[a.level];
              return (
                <div key={i} style={{ background: c.bg, border: `1px solid ${c.border}`, borderRadius: '9px', padding: '12px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '5px' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: c.icon, flexShrink: 0 }} />
                    <span style={{ fontSize: '11.5px', fontWeight: 700, color: c.txt, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{a.title}</span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--lo)', lineHeight: 1.5 }}>{a.msg}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Options Greeks Table */}
      <div className="dash-card">
        <div className="dash-card-head">
          <div className="dash-card-title">Options Greeks — Open Positions</div>
          <span style={{ fontSize: '11px', color: 'var(--lo)' }}>5 contracts</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Contract</th>
                <th style={{ textAlign: 'right' }}>Delta (Δ)</th>
                <th style={{ textAlign: 'right' }}>Gamma (Γ)</th>
                <th style={{ textAlign: 'right' }}>Theta (Θ)</th>
                <th style={{ textAlign: 'right' }}>Vega (ν)</th>
                <th style={{ textAlign: 'right' }}>Impl. Vol</th>
              </tr>
            </thead>
            <tbody>
              {GREEKS.map((g, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{g.sym}</td>
                  <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", color: g.delta.startsWith('+') ? 'var(--gain)' : 'var(--loss)' }}>{g.delta}</td>
                  <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", color: 'var(--lo)' }}>{g.gamma}</td>
                  <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", color: 'var(--loss)' }}>{g.theta}</td>
                  <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", color: 'var(--accent)' }}>{g.vega}</td>
                  <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>{g.iv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
