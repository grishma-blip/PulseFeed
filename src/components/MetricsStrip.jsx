import React from 'react';
import { CountUp } from './CountUp';

const METRICS = [
  {
    card: 'metric-card-blue',
    icon: 'metric-icon-blue',
    bigVal: 'blue',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={20} height={20}>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15 15 0 010 20 15 15 0 010-20z" />
      </svg>
    ),
    target: 42, suffix: '+', decimals: 0,
    label: 'Global exchanges connected',
    detail: 'Real-time feeds from every major venue',
  },
  {
    card: 'metric-card-purple',
    icon: 'metric-icon-purple',
    bigVal: 'purple',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={20} height={20}>
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    target: 8.4, suffix: 'M', decimals: 1,
    label: 'Events processed / second',
    detail: 'At peak load across all market hours',
  },
  {
    card: 'metric-card-cyan',
    icon: 'metric-icon-cyan',
    bigVal: 'cyan',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={20} height={20}>
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    target: 11, suffix: 'ms', decimals: 0,
    label: 'p99 ingestion latency',
    detail: 'Sub-20ms guaranteed in SLA',
  },
  {
    card: 'metric-card-green',
    icon: 'metric-icon-green',
    bigVal: 'green',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={20} height={20}>
        <rect x="2" y="2" width="20" height="8" rx="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
    target: 99.99, suffix: '%', decimals: 2,
    label: 'Platform uptime guarantee',
    detail: 'Active-active clusters, 5 regions',
  },
];

export function MetricsStrip() {
  return (
    <section style={{ padding: '72px 0', background: 'var(--bg)' }}>
      <div className="wrap">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="eyebrow">By the numbers</span>
          <h2 className="sec-title disp" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            Built for <span className="gradient-text">institutional scale.</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px' }}>
          {METRICS.map((m, i) => (
            <div key={i} className={`metric-card ${m.card}`}>
              <div className={`metric-icon ${m.icon}`}>
                {m.svg}
              </div>
              <div className={`metric-big-val ${m.bigVal}`}>
                <CountUp target={m.target} suffix={m.suffix} decimals={m.decimals} />
              </div>
              <div className="metric-big-label" style={{ fontWeight: 600, color: 'var(--hi)', marginTop: '4px', fontSize: '14px' }}>
                {m.label}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--lo)', marginTop: '6px' }}>{m.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
