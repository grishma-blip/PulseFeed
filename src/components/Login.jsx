import React, { useState, useEffect } from 'react';

export function Login({ onLogin, onBack }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingSteps, setLoadingSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    'Connecting to secure authentication gateway...',
    'Resolving public-key handshake (RSA 4096)...',
    'Verifying credentials against distributed database...',
    'Generating session tokens & JWT validation keys...',
    'Establishing secure WebSocket stream to edge node...',
    'Handshake complete. Unlocking Investerr Terminal! ✓',
  ];

  useEffect(() => {
    if (!loading) return;
    if (currentStep < steps.length) {
      const timer = setTimeout(() => {
        setLoadingSteps(prev => [...prev, steps[currentStep]]);
        setCurrentStep(prev => prev + 1);
      }, 480);
      return () => clearTimeout(timer);
    } else {
      const finishTimer = setTimeout(() => onLogin(), 600);
      return () => clearTimeout(finishTimer);
    }
  }, [loading, currentStep]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password.trim()) { setError('Please fill in all fields.'); return; }
    if (username.toLowerCase() === 'admin' && password === 'password') {
      setLoading(true);
      setLoadingSteps([steps[0]]);
      setCurrentStep(1);
    } else {
      setError('Invalid credentials. Hint: use admin / password');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: 'var(--bg)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Left decorative panel */}
      <div style={{
        flex: 1, background: 'var(--accent)', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', padding: '48px', position: 'relative', overflow: 'hidden',
        minWidth: 0,
      }}>
        {/* Grid background */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.1,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />

        {/* Glow blobs */}
        <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', filter: 'blur(60px)', top: -80, right: -60, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', filter: 'blur(80px)', bottom: -100, left: 0, pointerEvents: 'none' }} />

        {/* Logo */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div className="logo" style={{ color: '#fff' }}>
            <div style={{ width: 32, height: 32, background: 'rgba(255,255,255,0.2)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" width={17} height={17}>
                <path d="M3 12h4l3 8 4-16 3 8h4" />
              </svg>
            </div>
            <span style={{ color: '#fff' }}>INVEST<span style={{ color: 'rgba(255,255,255,0.75)' }}>ERR</span></span>
          </div>
        </div>

        {/* Center quote */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <h2 style={{ color: '#fff', fontSize: '36px', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-1px', marginBottom: '16px' }}>
            Institutional-grade analytics for the modern trader.
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '15px', lineHeight: 1.6 }}>
            Real-time data, AI-powered signals, and sub-millisecond execution — all in one terminal.
          </p>

          <div style={{ marginTop: '36px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              ['📊', '50M+ data points processed daily'],
              ['⚡', '0.3ms average execution latency'],
              ['🛡️', 'SOC 2 Type II compliant infrastructure'],
            ].map(([icon, text]) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'rgba(255,255,255,0.85)', fontSize: '13.5px' }}>
                <span>{icon}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats strip */}
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', gap: '32px', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '24px' }}>
          {[
            { val: '14,000+', label: 'Active Traders' },
            { val: '$2.8B', label: 'Daily Volume' },
            { val: '99.98%', label: 'Uptime SLA' },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '20px', fontWeight: 700, color: '#fff' }}>{s.val}</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.65)', marginTop: '2px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right login panel */}
      <div style={{
        width: '460px', flexShrink: 0, background: 'var(--surface)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px 40px', borderLeft: '1px solid var(--line)',
      }}>
        <div style={{ width: '100%', maxWidth: '360px' }}>
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--hi)', marginBottom: '8px', fontFamily: "'Space Grotesk',sans-serif" }}>
              Secure Terminal Login
            </h2>
            <p style={{ fontSize: '13.5px', color: 'var(--lo)', lineHeight: 1.5 }}>
              Access high-frequency execution and risk modules.
            </p>
          </div>

          {loading ? (
            <div style={{ minHeight: '280px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{
                  width: 18, height: 18,
                  border: '2px solid var(--line)',
                  borderTopColor: 'var(--accent)',
                  borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite',
                }} />
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '12px', color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.04em' }}>
                  AUTHENTICATING...
                </span>
              </div>
              <div style={{
                background: 'var(--surface2)', border: '1px solid var(--line)',
                borderRadius: '10px', padding: '16px',
                fontFamily: "'JetBrains Mono',monospace", fontSize: '11.5px',
                color: 'var(--lo)', lineHeight: '1.7', height: '220px', overflowY: 'auto',
              }}>
                {loadingSteps.map((step, idx) => (
                  <div key={idx} style={{
                    color: idx === loadingSteps.length - 1 ? 'var(--hi)' : 'var(--dim)',
                    marginBottom: '4px',
                  }}>
                    <span style={{ color: 'var(--accent)', marginRight: '8px' }}>{'>'}</span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {error && (
                <div style={{
                  background: 'var(--loss-soft)', border: '1px solid var(--loss-border)',
                  borderRadius: '8px', padding: '10px 14px',
                  color: 'var(--loss)', fontSize: '12.5px',
                }}>
                  {error}
                </div>
              )}

              <div>
                <label style={{ display: 'block', color: 'var(--lo)', fontSize: '12.5px', marginBottom: '6px', fontWeight: 500 }}>
                  Username
                </label>
                <input
                  type="text" value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="input-focus"
                  placeholder="Enter username"
                  style={{
                    width: '100%', background: 'var(--surface2)', border: '1px solid var(--line)',
                    borderRadius: '8px', padding: '11px 14px',
                    color: 'var(--hi)', fontSize: '14px', outline: 'none', transition: 'all 0.2s',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'var(--lo)', fontSize: '12.5px', marginBottom: '6px', fontWeight: 500 }}>
                  Password
                </label>
                <input
                  type="password" value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input-focus"
                  placeholder="Enter password"
                  style={{
                    width: '100%', background: 'var(--surface2)', border: '1px solid var(--line)',
                    borderRadius: '8px', padding: '11px 14px',
                    color: 'var(--hi)', fontSize: '14px', outline: 'none', transition: 'all 0.2s',
                  }}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '13px', justifyContent: 'center', fontSize: '14px', borderRadius: '9px', marginTop: '4px', letterSpacing: '0.02em' }}>
                Sign In to Terminal
              </button>

              <button type="button" onClick={onBack} style={{
                background: 'transparent', border: 'none', color: 'var(--lo)', fontSize: '13px',
                cursor: 'pointer', textAlign: 'center', transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--lo)'}
              >
                ← Back to landing page
              </button>

              <div style={{
                borderTop: '1px solid var(--line2)', paddingTop: '16px',
                fontSize: '12px', color: 'var(--dim)', textAlign: 'center', lineHeight: 1.5,
              }}>
                Demo access: <code style={{ color: 'var(--accent)', background: 'var(--accent-soft)', padding: '2px 7px', borderRadius: '5px' }}>admin</code>
                {' / '}
                <code style={{ color: 'var(--accent)', background: 'var(--accent-soft)', padding: '2px 7px', borderRadius: '5px' }}>password</code>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
