// Icons (simple inline SVG)
const Icon = ({ name, size = 16, className = '', style = {} }) => {
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>,
    star: <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>,
    bell: <><path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 003.4 0"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></>,
    moon: <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>,
    close: <><path d="M18 6L6 18M6 6l12 12"/></>,
    x: <><path d="M18 6L6 18M6 6l12 12"/></>,
    arrowUp: <path d="M12 19V5M5 12l7-7 7 7"/>,
    arrowDown: <path d="M12 5v14M5 12l7 7 7-7"/>,
    more: <><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></>,
    chevronDown: <path d="M6 9l6 6 6-6"/>,
    chevronRight: <path d="M9 18l6-6-6-6"/>,
    trend: <><path d="M23 6l-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/></>,
    flow: <><path d="M3 12h18M3 6h18M3 18h18"/></>,
    filter: <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className={className} style={style}>
      {paths[name]}
    </svg>
  );
};

// Format number
const fmt = (n, decimals = 2) => {
  if (typeof n !== 'number') return n;
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
};
const fmtPct = (n) => `${n >= 0 ? '+' : ''}${n.toFixed(2)}%`;
const fmtChange = (n) => `${n >= 0 ? '+' : ''}${n.toFixed(2)}`;
const upDn = (n) => n > 0 ? 'up' : n < 0 ? 'down' : 'flat';

// Simple sparkline
const Spark = ({ points, color, width = 120, height = 40, fill = true }) => {
  if (!points || points.length < 2) return null;
  const min = Math.min(...points), max = Math.max(...points);
  const range = max - min || 1;
  const step = width / (points.length - 1);
  const coords = points.map((p, i) => [i * step, height - ((p - min) / range) * height]);
  const path = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)} ${c[1].toFixed(1)}`).join(' ');
  const areaPath = `${path} L${width} ${height} L0 ${height} Z`;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      {fill && <path d={areaPath} fill={color} opacity="0.18"/>}
      <path d={path} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
  );
};

// K线图 (candlestick mock)
const Candlestick = ({ height = 300 }) => {
  const width = 640;
  const bars = 60;
  const data = React.useMemo(() => {
    let p = 180;
    return Array.from({ length: bars }, (_, i) => {
      const open = p;
      const close = p + (Math.random() - 0.48) * 6;
      const high = Math.max(open, close) + Math.random() * 3;
      const low = Math.min(open, close) - Math.random() * 3;
      p = close;
      return { open, close, high, low };
    });
  }, []);
  const allPrices = data.flatMap(d => [d.high, d.low]);
  const min = Math.min(...allPrices) - 2, max = Math.max(...allPrices) + 2;
  const range = max - min;
  const barW = width / bars;
  const y = p => height - ((p - min) / range) * height;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      {[0.2, 0.4, 0.6, 0.8].map(f => (
        <line key={f} x1="0" x2={width} y1={f*height} y2={f*height}
          stroke="var(--border-subtle)" strokeWidth="1" strokeDasharray="2 3"/>
      ))}
      {data.map((d, i) => {
        const up = d.close >= d.open;
        const color = up ? 'var(--up)' : 'var(--down)';
        const x = i * barW + barW/2;
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={y(d.high)} y2={y(d.low)} stroke={color} strokeWidth="1"/>
            <rect x={x - barW*0.35} y={Math.min(y(d.open), y(d.close))}
              width={barW*0.7} height={Math.abs(y(d.open)-y(d.close)) || 1}
              fill={color}/>
          </g>
        );
      })}
    </svg>
  );
};

// Area chart for minute line
const AreaChart = ({ points, height = 260, color = 'var(--up)' }) => {
  const width = 640;
  if (!points || points.length < 2) return null;
  const min = Math.min(...points), max = Math.max(...points);
  const range = max - min || 1;
  const step = width / (points.length - 1);
  const coords = points.map((p, i) => [i * step, height - ((p - min) / range) * (height - 20) - 10]);
  const path = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)} ${c[1].toFixed(1)}`).join(' ');
  const areaPath = `${path} L${width} ${height} L0 ${height} Z`;
  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="areaGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.25"/>
          <stop offset="1" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map(f => (
        <line key={f} x1="0" x2={width} y1={f*height} y2={f*height}
          stroke="var(--border-subtle)" strokeWidth="1" strokeDasharray="2 3"/>
      ))}
      <path d={areaPath} fill="url(#areaGrad)"/>
      <path d={path} fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  );
};

Object.assign(window, { Icon, fmt, fmtPct, fmtChange, upDn, Spark, Candlestick, AreaChart });
