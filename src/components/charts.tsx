'use client';

import { useMemo } from 'react';

export function Spark({
  points,
  color,
  width = 120,
  height = 40,
  fill = true,
}: {
  points: number[];
  color: string;
  width?: number;
  height?: number;
  fill?: boolean;
}) {
  if (!points || points.length < 2) return null;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const step = width / (points.length - 1);
  const coords = points.map((p, i) => [
    i * step,
    height - ((p - min) / range) * height,
  ]);
  const path = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)} ${c[1].toFixed(1)}`)
    .join(' ');
  const areaPath = `${path} L${width} ${height} L0 ${height} Z`;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
      {fill && <path d={areaPath} fill={color} opacity={0.18} />}
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AreaChart({
  points,
  height = 260,
  color = 'var(--up)',
  gradientId = 'areaGrad',
}: {
  points: number[];
  height?: number;
  color?: string;
  gradientId?: string;
}) {
  const width = 640;
  if (!points || points.length < 2) return null;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const step = width / (points.length - 1);
  const coords = points.map((p, i) => [
    i * step,
    height - ((p - min) / range) * (height - 20) - 10,
  ]);
  const path = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)} ${c[1].toFixed(1)}`)
    .join(' ');
  const areaPath = `${path} L${width} ${height} L0 ${height} Z`;
  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={0.25} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line
          key={f}
          x1="0"
          x2={width}
          y1={f * height}
          y2={f * height}
          stroke="var(--border-subtle)"
          strokeWidth={1}
          strokeDasharray="2 3"
        />
      ))}
      <path d={areaPath} fill={`url(#${gradientId})`} />
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Candlestick({
  height = 300,
  seed = 180,
  bars = 60,
}: {
  height?: number;
  seed?: number;
  bars?: number;
}) {
  const width = 640;
  const data = useMemo(() => {
    let p = seed;
    return Array.from({ length: bars }, () => {
      const open = p;
      const close = p + (Math.random() - 0.48) * 6;
      const high = Math.max(open, close) + Math.random() * 3;
      const low = Math.min(open, close) - Math.random() * 3;
      p = close;
      return { open, close, high, low };
    });
  }, [seed, bars]);

  const allPrices = data.flatMap((d) => [d.high, d.low]);
  const min = Math.min(...allPrices) - 2;
  const max = Math.max(...allPrices) + 2;
  const range = max - min;
  const barW = width / bars;
  const y = (p: number) => height - ((p - min) / range) * height;

  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
      {[0.2, 0.4, 0.6, 0.8].map((f) => (
        <line
          key={f}
          x1="0"
          x2={width}
          y1={f * height}
          y2={f * height}
          stroke="var(--border-subtle)"
          strokeWidth={1}
          strokeDasharray="2 3"
        />
      ))}
      {data.map((d, i) => {
        const up = d.close >= d.open;
        const color = up ? 'var(--up)' : 'var(--down)';
        const x = i * barW + barW / 2;
        return (
          <g key={i}>
            <line
              x1={x}
              x2={x}
              y1={y(d.high)}
              y2={y(d.low)}
              stroke={color}
              strokeWidth={1}
            />
            <rect
              x={x - barW * 0.35}
              y={Math.min(y(d.open), y(d.close))}
              width={barW * 0.7}
              height={Math.abs(y(d.open) - y(d.close)) || 1}
              fill={color}
            />
          </g>
        );
      })}
    </svg>
  );
}
