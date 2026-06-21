import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const MAP_NODES = [
  [12, 38], [22, 28], [30, 55], [42, 22], [48, 48],
  [58, 18], [64, 60], [72, 30], [80, 50], [88, 24],
  [16, 62], [54, 70], [36, 40], [76, 70], [92, 60]
];

export function Architecture() {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="architecture" style={{ borderTop: '1px solid var(--line)' }} ref={sectionRef}>
      <div className="wrap">
        <div className={`fade-in ${isVisible ? 'show' : ''}`} style={{ display: 'flex', justifyContent: 'space-between', gap: '32px', flexWrap: 'wrap', alignItems: 'flex-start', marginBottom: '32px' }}>
          <div style={{ flex: '1 1 500px' }}>
            <span className="eyebrow">Built for scale</span>
            <h2 className="sec-title disp" style={{ marginTop: '8px' }}>A DevOps backbone for millions of events a second.</h2>
            <p className="sec-desc" style={{ marginTop: '14px' }}>
              Multi-region by default, consistent under load, and resilient to single-region failure — modernized end-to-end with infrastructure-as-code and automated rollout.
            </p>
          </div>
          <div style={{
            background: 'var(--surface2)', border: '1px solid var(--line)', borderRadius: '12px',
            padding: '20px 24px', flex: '1 1 320px', maxWidth: '420px',
            display: 'flex', flexDirection: 'column', gap: '12px',
            boxShadow: '0 2px 12px rgba(0,0,0,0.03)'
          }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.07em', fontFamily: "'JetBrains Mono',monospace" }}>
              Challenges We Solve
            </div>
            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                'Sub-second processing requirements',
                'Multi-region deployments',
                'Data consistency',
                'Continuous model updates',
                'Operational resilience'
              ].map((challenge, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--hi)', fontWeight: 500 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="3.5" style={{ flexShrink: 0 }}>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {challenge}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="arch-grid">
          {/* Map Panel */}
          <div className={`arch-panel fade-in ${isVisible ? 'show' : ''}`} style={{ transitionDelay: '100ms' }}>
            <div className="arch-panel-head">
              <span>Exchange node coverage</span>
              <span style={{ color: 'var(--accent)' }}>42 active</span>
            </div>
            <div className="map-box">
              <svg viewBox="0 0 100 80" style={{ width: '100%', height: '100%' }} aria-label="Exchange network nodes map">
                {/* Horizontal Grid lines */}
                {Array.from({ length: 9 }).map((_, i) => (
                  <line key={`h-${i}`} x1="0" y1={i * 9} x2="100" y2={i * 9} stroke="#E2E6ED" strokeWidth="0.4" />
                ))}
                {/* Vertical Grid lines */}
                {Array.from({ length: 11 }).map((_, i) => (
                  <line key={`v-${i}`} x1={i * 9.5} y1="0" x2={i * 9.5} y2="80" stroke="#E2E6ED" strokeWidth="0.4" />
                ))}
                {/* Blinking exchange nodes */}
                {MAP_NODES.map(([x, y], i) => {
                  const dur = 2 + (i % 4);
                  return (
                    <g key={`node-${i}`}>
                      <circle cx={x} cy={y} r="1.6" fill="#2563EB" opacity="0.85">
                        <animate attributeName="r" values="1.6;3;1.6" dur={`${dur}s`} repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.85;0.15;0.85" dur={`${dur}s`} repeatCount="indefinite" />
                      </circle>
                      <circle cx={x} cy={y} r="1.6" fill="none" stroke="#2563EB" strokeWidth="0.4" />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Pipeline stages */}
          <div className={`arch-panel fade-in ${isVisible ? 'show' : ''}`} style={{ transitionDelay: '200ms' }}>
            <div className="arch-panel-head">
              <span>Pipeline stages</span>
            </div>
            <div className="pipeline">
              <div className="pipe-step">
                <div className="pipe-dot">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                  </svg>
                </div>
                <div>
                  <div className="pipe-title mono">Edge ingestion</div>
                  <div className="pipe-desc">Regional collectors normalize raw feeds at the edge</div>
                </div>
              </div>

              <div className="pipe-step">
                <div className="pipe-dot">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
                <div>
                  <div className="pipe-title mono">Stream processing</div>
                  <div className="pipe-desc">Event-driven pipeline computes analytics in motion</div>
                </div>
              </div>

              <div className="pipe-step">
                <div className="pipe-dot">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <ellipse cx="12" cy="5" rx="9" ry="3" />
                    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                  </svg>
                </div>
                <div>
                  <div className="pipe-title mono">Distributed cache</div>
                  <div className="pipe-desc">Strongly consistent state replicated across regions</div>
                </div>
              </div>

              <div className="pipe-step">
                <div className="pipe-dot">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="6" cy="6" r="3" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="12" r="3" />
                    <path d="M6 9v6M9 6h3a3 3 0 013 3M9 18h3a3 3 0 003-3" />
                  </svg>
                </div>
                <div>
                  <div className="pipe-title mono">CI/CD pipeline</div>
                  <div className="pipe-desc">Every release ships via zero-downtime blue/green deploys</div>
                </div>
              </div>

              <div className="pipe-step" style={{ borderLeft: '1px solid transparent' }}>
                <div className="pipe-dot">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="23 4 23 10 17 10" />
                    <polyline points="1 20 1 14 7 14" />
                    <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
                  </svg>
                </div>
                <div>
                  <div className="pipe-title mono">Model retraining</div>
                  <div className="pipe-desc">Recommendation models retrain continuously on fresh flow</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Supporting cards */}
        <div className="arch-cards">
          <div className={`arch-card fade-in ${isVisible ? 'show' : ''}`} style={{ transitionDelay: '300ms' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15 15 0 010 20 15 15 0 010-20z" />
            </svg>
            <div className="arch-card-title">Multi-region deployment</div>
            <div className="arch-card-desc">
              Active-active clusters across 5 regions with automated failover under 4 seconds.
            </div>
          </div>

          <div className={`arch-card fade-in ${isVisible ? 'show' : ''}`} style={{ transitionDelay: '400ms' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <div className="arch-card-title">Data consistency</div>
            <div className="arch-card-desc">
              Quorum-based replication guarantees consistent state across every region.
            </div>
          </div>

          <div className={`arch-card fade-in ${isVisible ? 'show' : ''}`} style={{ transitionDelay: '500ms' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
            <div className="arch-card-title">Operational resilience</div>
            <div className="arch-card-desc">
              99.99% uptime SLA backed by zero-downtime, canary-gated releases.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
