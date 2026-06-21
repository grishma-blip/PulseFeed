import React, { useEffect, useRef, useState } from 'react';

const START_PRICES = {
  NDX: { price: 18200, vol: 50 },
  BTC: { price: 67200, vol: 200 },
  ETH: { price: 3450, vol: 15 },
  SPX: { price: 5240, vol: 12 },
  GOLD: { price: 2348, vol: 6 },
  VIX: { price: 13.4, vol: 0.15 },
};

function generateCandles(count = 60, startPrice = 18200, vol = 40) {
  const candles = [];
  let price = startPrice;
  for (let i = 0; i < count; i++) {
    const open = price + (Math.random() - 0.5) * (vol * 0.6);
    const close = open + (Math.random() - 0.5) * vol;
    const high = Math.max(open, close) + Math.random() * (vol * 0.3);
    const low = Math.min(open, close) - Math.random() * (vol * 0.3);
    candles.push({ open, close, high, low });
    price = close;
  }
  return candles;
}

export function CandlestickChart({ width = 600, height = 240, symbol = 'NDX', color = '#2563EB' }) {
  const [candles, setCandles] = useState([]);
  const svgRef = useRef(null);

  useEffect(() => {
    const config = START_PRICES[symbol] || { price: 1000, vol: 5 };
    setCandles(generateCandles(60, config.price, config.vol));
  }, [symbol]);

  useEffect(() => {
    const interval = setInterval(() => {
      const config = START_PRICES[symbol] || { price: 1000, vol: 5 };
      const vol = config.vol;
      setCandles(prev => {
        if (prev.length === 0) return prev;
        const last = prev[prev.length - 1];
        const open = last.close + (Math.random() - 0.5) * (vol * 0.15);
        const close = open + (Math.random() - 0.5) * (vol * 0.6);
        const high = Math.max(open, close) + Math.random() * (vol * 0.18);
        const low = Math.min(open, close) - Math.random() * (vol * 0.18);
        return [...prev.slice(1), { open, close, high, low }];
      });
    }, 1200);
    return () => clearInterval(interval);
  }, [symbol]);

  const padding = { top: 12, bottom: 24, left: 8, right: 8 };
  const allValues = candles.flatMap(c => [c.high, c.low]);
  const minVal = Math.min(...allValues);
  const maxVal = Math.max(...allValues);
  const range = maxVal - minVal || 1;

  const toY = (val) =>
    padding.top + ((maxVal - val) / range) * (height - padding.top - padding.bottom);
  const candleW = (width - padding.left - padding.right) / candles.length;

  // Compute volume as normalized bar heights (20px max)
  const maxVol = 100;
  const volH = 30;

  // Grid lines
  const gridLines = 5;
  const gridStep = (maxVal - minVal) / gridLines;

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height={height}
      style={{ display: 'block', fontFamily: "'JetBrains Mono', monospace" }}
    >
      {/* Grid */}
      {Array.from({ length: gridLines + 1 }, (_, i) => {
        const val = minVal + i * gridStep;
        const y = toY(val);
        return (
          <g key={i}>
            <line
              x1={padding.left} y1={y}
              x2={width - padding.right} y2={y}
              stroke="#E2E6ED" strokeWidth="0.8" strokeDasharray="4 4"
            />
            <text
              x={width - padding.right - 2} y={y - 3}
              fontSize="8" fill="#9AA4B4" textAnchor="end"
            >
              {val.toFixed(0)}
            </text>
          </g>
        );
      })}

      {/* Candles */}
      {candles.map((c, i) => {
        const x = padding.left + i * candleW;
        const cx = x + candleW / 2;
        const isUp = c.close >= c.open;
        const bodyTop = toY(Math.max(c.open, c.close));
        const bodyBot = toY(Math.min(c.open, c.close));
        const bodyH = Math.max(bodyBot - bodyTop, 1);
        const upColor = '#059669';
        const downColor = '#DC2626';
        const clr = isUp ? upColor : downColor;
        const bodyW = Math.max(candleW * 0.55, 3);

        return (
          <g key={i}>
            {/* Wick */}
            <line
              x1={cx} y1={toY(c.high)}
              x2={cx} y2={toY(c.low)}
              stroke={clr} strokeWidth="1"
            />
            {/* Body */}
            <rect
              x={cx - bodyW / 2}
              y={bodyTop}
              width={bodyW}
              height={bodyH}
              fill={isUp ? upColor : downColor}
              fillOpacity={isUp ? 0.88 : 0.88}
              rx={1}
            />
          </g>
        );
      })}
    </svg>
  );
}
