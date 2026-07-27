"use client";

import { motion } from "framer-motion";

// A soft, low-opacity procedural candlestick strip used as ambient
// background texture. Purely decorative — not real market data.
function generateCandles(seedBase: number, count: number) {
  const candles = [];
  let seed = seedBase;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  let base = 50;
  for (let i = 0; i < count; i++) {
    const open = base;
    const close = base + (rand() - 0.48) * 22;
    const high = Math.max(open, close) + rand() * 8;
    const low = Math.min(open, close) - rand() * 8;
    base = close;
    candles.push({ open, close, high, low, up: close >= open });
  }
  return candles;
}

export function CandlestickBackground({
  className = "",
  opacity = 0.16,
  seed = 7,
}: {
  className?: string;
  opacity?: number;
  seed?: number;
}) {
  const candles = generateCandles(seed, 46);
  const width = 1200;
  const height = 260;
  const slot = width / candles.length;

  return (
    <div className={className} style={{ opacity }} aria-hidden>
      <motion.svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="h-full w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        {candles.map((c, i) => {
          const x = i * slot + slot / 2;
          const color = c.up ? "#00c853" : "#8a8a8a";
          const bodyTop = height - Math.max(c.open, c.close) * 2;
          const bodyBottom = height - Math.min(c.open, c.close) * 2;
          const wickTop = height - c.high * 2;
          const wickBottom = height - c.low * 2;
          return (
            <g key={i}>
              <line
                x1={x}
                x2={x}
                y1={wickTop}
                y2={wickBottom}
                stroke={color}
                strokeWidth={1}
              />
              <rect
                x={x - slot * 0.28}
                y={bodyTop}
                width={slot * 0.56}
                height={Math.max(2, bodyBottom - bodyTop)}
                fill={color}
                rx={1}
              />
            </g>
          );
        })}
      </motion.svg>
    </div>
  );
}
