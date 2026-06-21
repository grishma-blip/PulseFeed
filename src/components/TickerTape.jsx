import React, { useState, useEffect } from 'react';

const INITIAL_SYMS = [
  { sym: "NDX", dir: 1, base: 18200.50 },
  { sym: "SPX", dir: 1, base: 5120.30 },
  { sym: "FTSE", dir: -1, base: 7950.40 },
  { sym: "DAX", dir: 1, base: 18010.80 },
  { sym: "NIKKEI", dir: -1, base: 38500.20 },
  { sym: "HSI", dir: 1, base: 16500.60 },
  { sym: "BSE", dir: 1, base: 73000.10 },
  { sym: "ASX", dir: -1, base: 7700.50 },
  { sym: "TSX", dir: 1, base: 21800.40 },
  { sym: "EURUSD", dir: -1, base: 1.0850 },
  { sym: "BTC", dir: 1, base: 67200.00 },
  { sym: "WTI", dir: -1, base: 82.50 },
  { sym: "GOLD", dir: 1, base: 2350.20 },
  { sym: "VIX", dir: -1, base: 13.40 },
  { sym: "NSE", dir: 1, base: 22400.90 }
];

export function TickerTape() {
  const [ticks, setTicks] = useState(() =>
    INITIAL_SYMS.map(s => {
      const price = s.base + (Math.random() - 0.5) * (s.base * 0.01);
      const pct = Math.random() * 2.4;
      return { ...s, price, pct };
    })
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTicks(prevTicks =>
        prevTicks.map(t => {
          const changeDir = Math.random() > 0.48 ? 1 : -1;
          const fluctuation = changeDir * (Math.random() * (t.base * 0.0015));
          const newPrice = Math.max(t.price + fluctuation, 0.01);
          const pct = Math.abs((newPrice - t.base) / t.base) * 100;
          return {
            ...t,
            price: newPrice,
            pct,
            dir: changeDir
          };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const displayTicks = [...ticks, ...ticks];

  return (
    <div className="ticker-outer">
      <div className="ticker-track">
        {displayTicks.map((t, idx) => (
          <div key={`${t.sym}-${idx}`} className={`tick ${t.dir > 0 ? 'up' : 'down'}`}>
            <b>{t.sym}</b>
            <span>{t.price.toFixed(t.base < 10 ? 4 : 2)}</span>
            <span>{t.dir > 0 ? '▲' : '▼'} {t.pct.toFixed(2)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
