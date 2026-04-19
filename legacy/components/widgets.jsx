// Index overview cards
function IndexRow({ market }) {
  const indices = market === 'US' ? window.STOCK_DATA.usIndices :
                  market === 'CROSS' ? [...window.STOCK_DATA.aIndices.slice(0,2), ...window.STOCK_DATA.usIndices.slice(0,2)] :
                  window.STOCK_DATA.aIndices;
  return (
    <div className="index-row">
      {indices.map(idx => {
        const up = idx.changePct >= 0;
        return (
          <div key={idx.code} className="index-card">
            <div className="name">{idx.name}</div>
            <div className={`price ${up ? 'up' : 'down'}`}>{fmt(idx.price)}</div>
            <div className={`change ${up ? 'up' : 'down'}`}>
              {fmtChange(idx.change)} &nbsp; {fmtPct(idx.changePct)}
            </div>
            <div className="spark">
              <Spark points={idx.points} color={up ? 'var(--up)' : 'var(--down)'} width={280} height={40}/>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Heatmap
function Heatmap({ onCellClick }) {
  const sectors = window.STOCK_DATA.aSectors;
  const getColor = (pct) => {
    const abs = Math.min(Math.abs(pct) / 4, 1);
    const base = pct >= 0 ? [[0.65, 0.20, 28], [0.52, 0.24, 28]] : [[0.65, 0.14, 155], [0.50, 0.18, 155]];
    const [l, c, h] = [
      base[0][0] + (base[1][0] - base[0][0]) * abs,
      base[0][1] + (base[1][1] - base[0][1]) * abs,
      base[0][2],
    ];
    if (Math.abs(pct) < 0.3) return 'oklch(0.78 0.02 60)';
    return `oklch(${l} ${c} ${h})`;
  };
  return (
    <div className="heatmap">
      {sectors.map(s => (
        <div key={s.name} className="heat-cell"
          style={{ background: getColor(s.changePct) }}
          onClick={() => onCellClick && onCellClick(s)}>
          <div>
            <div className="h-name">{s.name}</div>
            <div className="h-count">{s.count} 只 · {s.marketCap}</div>
          </div>
          <div className="h-change">{fmtPct(s.changePct)}</div>
        </div>
      ))}
    </div>
  );
}

// Ranking list
function Ranking({ stocks, type = 'up' }) {
  const sorted = [...stocks].sort((a, b) => type === 'up' ? b.changePct - a.changePct : a.changePct - b.changePct).slice(0, 7);
  return (
    <div className="rank-list">
      {sorted.map((s, i) => (
        <div key={s.code} className="rank-item">
          <div className={`rank-num ${i < 3 ? 'top' : ''}`}>{String(i+1).padStart(2,'0')}</div>
          <div className="rank-info">
            <div className="n">{s.name}</div>
            <div className="c">{s.code}</div>
          </div>
          <div className="rank-right">
            <div className={`pill ${upDn(s.changePct)}-bg`}>{fmtPct(s.changePct)}</div>
            <div className="p text-3" style={{marginTop: 3}}>{fmt(s.price)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Capital flow
function CapitalFlow() {
  const nb = window.STOCK_DATA.capitalFlow.northbound;
  const mn = window.STOCK_DATA.capitalFlow.main;
  const [tab, setTab] = React.useState('northbound');
  const d = tab === 'northbound' ? nb : mn;
  const inP = (d.buy || d.inflow) / ((d.buy || d.inflow) + (d.sell || d.outflow)) * 100;

  return (
    <div>
      <div className="tab-strip mb-3">
        <button className={tab === 'northbound' ? 'active' : ''} onClick={() => setTab('northbound')}>北向资金</button>
        <button className={tab === 'main' ? 'active' : ''} onClick={() => setTab('main')}>主力资金</button>
      </div>
      <div className="flow-hero">
        <span className={`big ${upDn(d.total)}`}>{fmtChange(d.total)}</span>
        <span className="text-3 text-sm">亿元 · 今日净流入</span>
      </div>
      <div className="flow-bar">
        <div className="in" style={{ width: `${inP}%` }}/>
        <div className="out" style={{ width: `${100-inP}%` }}/>
      </div>
      <div className="flow-legend">
        <span><span className="up">●</span> 流入 {fmt(d.buy || d.inflow, 1)}</span>
        <span><span className="down">●</span> 流出 {fmt(d.sell || d.outflow, 1)}</span>
      </div>
      <div className="section-title mb-3">活跃个股</div>
      <div className="flow-top">
        {d.top.map(t => {
          const p = Math.abs(t.flow) / Math.max(...d.top.map(x => Math.abs(x.flow))) * 100;
          return (
            <div key={t.name}>
              <div className="flow-top-item">
                <span className="n">{t.name}</span>
                <span className={`v ${upDn(t.flow)}`}>{fmtChange(t.flow)}亿</span>
              </div>
              <div style={{
                height: 3, background: 'var(--bg-sunken)', borderRadius: 2, marginTop: 4,
              }}>
                <div style={{
                  height: '100%', width: `${p}%`,
                  background: t.flow >= 0 ? 'var(--up)' : 'var(--down)',
                  borderRadius: 2,
                }}/>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// News feed
function NewsFeed({ compact = false }) {
  return (
    <div className="news-list">
      {window.STOCK_DATA.news.slice(0, compact ? 5 : 8).map((n, i) => (
        <div key={i} className="news-item">
          <div className="news-meta">
            <span className="news-time">{n.time}</span>
            <span className={`news-tag ${n.hot ? 'hot' : ''}`}>{n.tag}</span>
            <span className="news-source">{n.source}</span>
          </div>
          <div className="news-title">{n.title}</div>
        </div>
      ))}
    </div>
  );
}

// Main stock table
function StockTable({ stocks, onStockClick, onToggleStar, flashes }) {
  const [sortKey, setSortKey] = React.useState('changePct');
  const [sortDir, setSortDir] = React.useState('desc');

  const toggleSort = (k) => {
    if (sortKey === k) setSortDir(sortDir === 'desc' ? 'asc' : 'desc');
    else { setSortKey(k); setSortDir('desc'); }
  };

  const sorted = React.useMemo(() => {
    return [...stocks].sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      if (typeof va === 'string') return sortDir === 'desc' ? vb.localeCompare(va) : va.localeCompare(vb);
      return sortDir === 'desc' ? vb - va : va - vb;
    });
  }, [stocks, sortKey, sortDir]);

  const Th = ({ k, label, first }) => (
    <th onClick={() => toggleSort(k)} style={first ? { textAlign: 'left' } : {}}>
      {label}
      {sortKey === k && <span className="sort-arr">{sortDir === 'desc' ? '↓' : '↑'}</span>}
    </th>
  );

  return (
    <table className="stock-table">
      <thead>
        <tr>
          <Th k="name" label="名称 / 代码" first/>
          <Th k="price" label="最新价"/>
          <Th k="changePct" label="涨跌幅"/>
          <Th k="change" label="涨跌额"/>
          <Th k="volume" label="成交量"/>
          <Th k="marketCap" label="市值"/>
          <Th k="pe" label="市盈率"/>
          <Th k="pb" label="市净率"/>
        </tr>
      </thead>
      <tbody>
        {sorted.map(s => {
          const up = s.changePct >= 0;
          const flash = flashes[s.code];
          return (
            <tr key={s.code}
              className={flash ? (flash > 0 ? 'flash-up' : 'flash-down') : ''}
              onClick={() => onStockClick(s)}>
              <td>
                <div className="stock-name-cell">
                  <div className="stock-tick" style={{ background: up ? 'var(--up)' : 'var(--down)' }}/>
                  <button className={`star-btn ${s.star ? 'on' : ''}`}
                    onClick={(e) => { e.stopPropagation(); onToggleStar(s.code); }}>
                    <Icon name="star" size={14} style={{ fill: s.star ? 'currentColor' : 'none' }}/>
                  </button>
                  <div>
                    <div className="stock-name-text">{s.name}</div>
                    <div className="stock-code">{s.code} · {s.sector}</div>
                  </div>
                </div>
              </td>
              <td className={up ? 'up' : 'down'}>{fmt(s.price)}</td>
              <td><span className={`pill ${up ? 'up-bg' : 'down-bg'}`}>{fmtPct(s.changePct)}</span></td>
              <td className={up ? 'up' : 'down'}>{fmtChange(s.change)}</td>
              <td className="text-2">{s.volume}</td>
              <td className="text-2">{s.marketCap}</td>
              <td className="text-2">{s.pe}</td>
              <td className="text-2">{s.pb}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

Object.assign(window, { IndexRow, Heatmap, Ranking, CapitalFlow, NewsFeed, StockTable });
