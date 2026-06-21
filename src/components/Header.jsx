import React, { useState, useEffect } from 'react';

export function Header({ onLogin }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header id="header" className={isScrolled ? 'scrolled' : ''}>
      <div className="wrap navbar">
        <div className="logo">
          <div className="box">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3">
              <path d="M3 12h4l3 8 4-16 3 8h4" />
            </svg>
          </div>
          <span>INVEST<span className="accent">ERR</span></span>
        </div>
        <nav className="navlinks" aria-label="Main Navigation">
          <a href="#platform">Platform</a>
          <a href="#architecture">Architecture</a>
          <a href="#pricing">Pricing</a>
          <a href="#">Docs</a>
        </nav>
        <div className="navright">
          <span className="loglink" onClick={onLogin}>Log in</span>
          <button className="btn btn-primary" aria-label="Request Demo" onClick={onLogin}>
            Request Demo
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0A0B0D" strokeWidth="2.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
