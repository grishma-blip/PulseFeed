import React, { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export function Pricing() {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // 'monthly' or 'yearly'

  return (
    <section id="pricing" style={{ borderTop: '1px solid var(--line)' }} ref={sectionRef}>
      <div className="wrap">
        <div className={`fade-in ${isVisible ? 'show' : ''}`} style={{ textAlign: 'center' }}>
          <span className="eyebrow">Pricing</span>
          <h2 className="sec-title disp" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            Built to scale with your book.
          </h2>

          {/* Billing Cycle Toggle */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            background: 'var(--surface2)',
            border: '1px solid var(--line)',
            borderRadius: '999px',
            padding: '4px',
            marginTop: '28px',
            gap: '4px'
          }}>
            <button
              onClick={() => setBillingPeriod('monthly')}
              style={{
                background: billingPeriod === 'monthly' ? 'var(--line)' : 'transparent',
                color: billingPeriod === 'monthly' ? 'var(--hi)' : 'var(--lo)',
                border: 'none',
                borderRadius: '999px',
                padding: '8px 16px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              style={{
                background: billingPeriod === 'yearly' ? 'var(--line)' : 'transparent',
                color: billingPeriod === 'yearly' ? 'var(--hi)' : 'var(--lo)',
                border: 'none',
                borderRadius: '999px',
                padding: '8px 16px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              Yearly
              <span style={{
                background: 'var(--accent)',
                color: 'var(--bg)',
                fontSize: '9px',
                fontWeight: 800,
                padding: '2px 6px',
                borderRadius: '999px'
              }}>
                -20%
              </span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {/* Plan 1: Starter */}
          <div className={`price-card fade-in ${isVisible ? 'show' : ''}`} style={{ transitionDelay: '100ms' }}>
            <div className="price-name disp">Starter</div>
            <div className="price-amt">
              <span className="num">₹0</span>
              <span className="note">for evaluation</span>
            </div>
            <ul className="price-feats">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                3 exchanges
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                1-min delayed data
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Basic risk dashboard
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Community support
              </li>
            </ul>
            <button className="price-btn ghost" aria-label="Get Started with Starter Plan">Get started</button>
          </div>

          {/* Plan 2: Professional */}
          <div className={`price-card featured fade-in ${isVisible ? 'show' : ''}`} style={{ transitionDelay: '200ms' }}>
            <span className="badge">MOST POPULAR</span>
            <div className="price-name disp">Professional</div>
            <div className="price-amt">
              <span className="num">
                {billingPeriod === 'monthly' ? '₹1,999' : '₹19,999'}
              </span>
              <span className="note">/ month</span>
            </div>
            <ul className="price-feats">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                40+ exchanges, real-time
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Algo trading sandbox
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Full risk + allocation suite
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                99.9% SLA
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Priority support
              </li>
            </ul>
            <button className="price-btn primary" aria-label="Get Started with Professional Plan">Get started</button>
          </div>

          {/* Plan 3: Enterprise */}
          <div className={`price-card fade-in ${isVisible ? 'show' : ''}`} style={{ transitionDelay: '300ms' }}>
            <div className="price-name disp">Enterprise</div>
            <div className="price-amt">
              <span className="num">Custom</span>
              <span className="note">for institutions</span>
            </div>
            <ul className="price-feats">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Dedicated regional cluster
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Custom model training
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                99.99% SLA + failover
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                On-call engineering
              </li>
            </ul>
            <button className="price-btn ghost" aria-label="Talk to Sales for Enterprise Plan">Talk to sales</button>
          </div>
        </div>
      </div>
    </section>
  );
}
