import React, { useState } from 'react';
import { Header } from './components/Header';
import { TickerTape } from './components/TickerTape';
import { Hero } from './components/Hero';
import { MetricsStrip } from './components/MetricsStrip';
import { Platform } from './components/Platform';
import { Architecture } from './components/Architecture';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';

function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'login' | 'dashboard'

  if (view === 'login') {
    return <Login onLogin={() => setView('dashboard')} onBack={() => setView('landing')} />;
  }

  if (view === 'dashboard') {
    return <Dashboard onLogout={() => setView('landing')} />;
  }

  return (
    <>
      <Header onLogin={() => setView('login')} />
      <TickerTape />
      <main>
        <Hero onGetStarted={() => setView('login')} />
        <MetricsStrip />
        <Platform />
        <Architecture />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}

export default App;
