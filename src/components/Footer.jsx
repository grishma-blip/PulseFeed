import React from 'react';

export function Footer() {
  return (
    <footer>
      <div className="wrap foot-top">
        <div>
          <div className="logo">
            <div className="box" style={{ width: '24px', height: '24px' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" style={{ width: '13px', height: '13px' }}>
                <path d="M3 12h4l3 8 4-16 3 8h4" />
              </svg>
            </div>
            <span style={{ fontSize: '15px' }}>INVESTERR</span>
          </div>
          <p className="foot-desc">
            Real-time market intelligence for institutional trading desks. SOC2 Type II compliant, encrypted in transit and at rest.
          </p>
        </div>
        <div className="foot-cols">
          <div className="foot-col">
            <div className="foot-col-head">Product</div>
            <div>Platform</div>
            <div>Architecture</div>
            <div>Pricing</div>
          </div>
          <div className="foot-col">
            <div className="foot-col-head">Company</div>
            <div>About</div>
            <div>Careers</div>
            <div>Status</div>
          </div>
          <div className="foot-col">
            <div className="foot-col-head">Legal</div>
            <div>Privacy</div>
            <div>Terms</div>
            <div>Compliance</div>
          </div>
        </div>
      </div>
      <div className="wrap foot-bottom">
        © 2026 Investerr Technologies. All systems operational.
      </div>
    </footer>
  );
}
