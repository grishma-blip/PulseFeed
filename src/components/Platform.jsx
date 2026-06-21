import React, { useMemo } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

// Helpers for data generation
function genSeries(n, base, vol) {
  let v = base;
  const arr = [];
  for (let i = 0; i < n; i++) {
    v += (Math.random() - 0.48) * vol;
    v = Math.max(v, base * 0.4);
    arr.push(v);
  }
  return arr;
}

function pathFromSeries(series, w, h, padTop = 8, padBot = 8) {
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = (max - min) || 1;
  return series.map((v, i) => {
    const x = (i / (series.length - 1)) * w;
    const y = padTop + (h - padTop - padBot) * (1 - (v - min) / span);
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
}

export function Platform() {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.15, triggerOnce: true });

  // Engine 1: Mini Line Chart Path (Calculated once)
  const lineChartPath = useMemo(() => {
    const series = genSeries(40, 60, 4);
    return pathFromSeries(series, 400, 80, 6, 6);
  }, []);

  // Engine 2: Backtest Bars (Calculated once)
  const backtestBars = useMemo(() => {
    const series = genSeries(24, 50, 5);
    const maxVal = Math.max(...series);
    return series.map((v, i) => ({
      height: `${(v / maxVal * 100).toFixed(0)}%`,
      isHi: i % 4 === 0
    }));
  }, []);

  // Engine 3: Risk Gauge
  const gaugeArcOffset = isVisible ? (201 - 201 * 0.34) : 201;

  // Engine 4: Allocation Fills
  const allocations = [
    { label: 'Equities', pct: 42, color: 'var(--accent)' },
    { label: 'Fixed Income', pct: 28, color: 'var(--gain)' },
    { label: 'Derivatives', pct: 18, color: 'var(--lo)' },
    { label: 'Cash', pct: 12, color: 'var(--dim)' }
  ];

  return (
    <section id="platform" ref={sectionRef}>
      <div className="wrap">
        <div className={`fade-in ${isVisible ? 'show' : ''}`}>
          <span className="eyebrow">Core platform</span>
          <h2 className="sec-title disp">Four engines, one feed.</h2>
        </div>

        <div className="feat-grid">
          {/* Card 01 - Real-Time */}
          <div className={`feat-card fade-in ${isVisible ? 'show' : ''}`} style={{ transitionDelay: '100ms' }}>
            <div className="feat-top">
              <div className="icon-box icon-box-blue">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="2" />
                  <path d="M16.24 7.76a6 6 0 010 8.48M7.76 16.24a6 6 0 010-8.48M19.07 4.93a10 10 0 010 14.14M4.93 19.07a10 10 0 010-14.14" />
                </svg>
              </div>
              <span className="feat-tag">01 · Real-time</span>
            </div>
            <div className="feat-title disp">Real-time analytics</div>
            <p className="feat-desc">
              Tick-level analytics computed in-stream across every connected venue, surfaced to your dashboards in under 50ms — no batch delay, ever.
            </p>
            <div className="feat-vis">
              <svg id="lineChart1" viewBox="0 0 400 80" preserveAspectRatio="none" style={{ width: '100%', height: '80px' }}>
                <path d={lineChartPath} fill="none" stroke="var(--accent)" strokeWidth="1.5" />
              </svg>
            </div>
          </div>

          {/* Card 02 - Algorithmic Support */}
          <div className={`feat-card fade-in ${isVisible ? 'show' : ''}`} style={{ transitionDelay: '200ms' }}>
            <div className="feat-top">
              <div className="icon-box icon-box-purple">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                  <path d="M9 9h6v6H9z" />
                </svg>
              </div>
              <span className="feat-tag">02 · Execution</span>
            </div>
            <div className="feat-title disp">Algorithmic trading support</div>
            <p className="feat-desc">
              Backtest, simulate, and deploy strategies against live order books. Signal triggers and execution paths are versioned and auditable.
            </p>
            <div className="feat-vis">
              <div className="bars" id="backtestBars">
                {backtestBars.map((bar, idx) => (
                  <div
                    key={idx}
                    className={`bar ${bar.isHi ? 'hi' : ''}`}
                    style={{ height: bar.height }}
                  ></div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 03 - Risk Analysis */}
          <div className={`feat-card fade-in ${isVisible ? 'show' : ''}`} style={{ transitionDelay: '300ms' }}>
            <div className="feat-top">
              <div className="icon-box icon-box-cyan">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 2L2 7v6c0 5 4 9 10 9s10-4 10-9V7l-10-5z" />
                  <line x1="12" y1="8" x2="12" y2="13" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <span className="feat-tag">03 · Risk</span>
            </div>
            <div className="feat-title disp">Risk analysis</div>
            <p className="feat-desc">
              Continuous exposure scoring across positions, counterparties, and correlated assets — with alerts before limits are breached.
            </p>
            <div className="feat-vis gauge-wrap">
              <svg className="gauge" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="32" fill="none" stroke="var(--line2)" strokeWidth="8" />
                <circle
                  id="gaugeArc"
                  cx="40"
                  cy="40"
                  r="32"
                  fill="none"
                  stroke="#FB6B6B"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="201"
                  strokeDashoffset={gaugeArcOffset}
                  transform="rotate(-90 40 40)"
                  style={{
                    transition: 'stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1)'
                  }}
                />
              </svg>
              <div>
                <div className="gauge-val mono">34<small>/100</small></div>
                <div className="gauge-label">Portfolio exposure score</div>
              </div>
            </div>
          </div>

          {/* Card 04 - Allocation */}
          <div className={`feat-card fade-in ${isVisible ? 'show' : ''}`} style={{ transitionDelay: '400ms' }}>
            <div className="feat-top">
              <div className="icon-box icon-box-green">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21.21 15.89A10 10 0 118 2.83" />
                  <path d="M22 12A10 10 0 0012 2v10z" />
                </svg>
              </div>
              <span className="feat-tag">04 · Allocation</span>
            </div>
            <div className="feat-title disp">Portfolio recommendations</div>
            <p className="feat-desc">
              ML-driven rebalancing suggestions tuned to risk appetite and market regime, refreshed continuously as conditions shift.
            </p>
            <div className="feat-vis" id="allocBars">
              {allocations.map((alloc, idx) => (
                <div className="alloc-row" key={idx}>
                  <div className="alloc-top">
                    <span>{alloc.label}</span>
                    <span>{alloc.pct}%</span>
                  </div>
                  <div className="alloc-track">
                    <div
                      className="alloc-fill"
                      style={{
                        backgroundColor: alloc.color,
                        width: isVisible ? `${alloc.pct}%` : '0%'
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
