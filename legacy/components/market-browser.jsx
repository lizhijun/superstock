// Market browser component — 全市场股票浏览

const { useState, useEffect, useMemo, useRef } = React;

// --- Utilities ---
const formatMarketCap = (v, isUS) => {
  if (isUS) {
    // v in 亿美元
    if (v >= 10000) return `$${(v/10000).toFixed(2)}T`;
    if (v >= 100) return `$${(v/100).toFixed(1)}B`;
    return `$${v}B`;
  }
  if (v >= 10000) return `${(v/10000).toFixed(2)}万亿`;
  return `${v}亿`;
};
const marketCapToAxis = (v) => v; // 亿

// Generate sparkline history for stock
const genHistory = (seed, base, trend) => {
  let rng = seed;
  const rand = () => { rng = (rng * 9301 + 49297) % 233280; return rng / 233280; };
  const pts = [];
  let p = base * (1 - trend * 0.02 - 0.01);
  for (let i = 0; i < 30; i++) {
    p += (rand() - 0.5 + trend * 0.08) * base * 0.015;
    pts.push(p);
  }
  pts[pts.length - 1] = base;
  return pts;
};

// Small sparkline
const MiniSpark = ({ points, color, width = 380, height = 70 }) => {
  if (!points || points.length < 2) return null;
  const min = Math.min(...points), max = Math.max(...points);
  const range = max - min || 1;
  const step = width / (points.length - 1);
  const coords = points.map((p, i) => [i * step, height - ((p - min) / range) * height]);
  const path = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)} ${c[1].toFixed(1)}`).join(' ');
  const areaPath = `${path} L${width} ${height} L0 ${height} Z`;
  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <path d={areaPath} fill={color} opacity="0.15"/>
      <path d={path} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
  );
};

const MBTopbar = ({ dark, onToggleTheme }) => (
  <div className="topbar">
    <div className="logo"><div className="logo-mark">T</div><span>Terminal</span></div>
    <a href="Terminal - 股票看板.html" className="market-tab" style={{textDecoration:'none', padding:'6px 14px'}}>看板</a>
    <a href="合集详情 - AI 核心资产.html" className="market-tab" style={{textDecoration:'none', padding:'6px 14px'}}>我的合集</a>
    <a href="热门合集排行榜.html" className="market-tab" style={{textDecoration:'none', padding:'6px 14px'}}>🔥 热门</a>
    <span className="market-tab active">📊 市场</span>
    <div className="top-status" style={{marginLeft:'auto'}}>
      <div className="flex items-center gap-2"><div className="status-dot"/><span>实时行情</span></div>
    </div>
    <button className="icon-btn" onClick={onToggleTheme}>
      <Icon name={dark ? 'sun' : 'moon'} size={16}/>
    </button>
    <button className="icon-btn"><Icon name="settings" size={16}/></button>
  </div>
);

// Right side: detail panel for selected stock
function StockDetailPanel({ stock, onClose, isUS, starred, onToggleStar, collections, inCollections, onAddToCollection, onCreateCollection }) {
  const [range, setRange] = useState('1M');
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [newColName, setNewColName] = useState('');

  if (!stock) return null;

  const up = stock.changePct >= 0;
  const color = up ? 'var(--up)' : 'var(--down)';
  const history = genHistory(stock.code.split('').reduce((a,c)=>a+c.charCodeAt(0),0), stock.price, stock.changePct/5);

  return (
    <div className="mb-detail">
      <div className="mb-detail-head">
        <div className="mb-detail-top">
          <div style={{minWidth: 0, flex: 1}}>
            <div className="mb-detail-name">
              {stock.name}
              {stock.sector && <span className="mb-tag">{stock.sector}</span>}
            </div>
            <div className="mb-detail-code">
              <span>{stock.exchange}:{stock.code}</span>
              <span>·</span>
              <span>{stock.industry}</span>
            </div>
          </div>
          <button className="mb-detail-close" onClick={onClose}><Icon name="close" size={16}/></button>
        </div>
        <div className="mb-detail-price" style={{color}}>
          {isUS ? '$' : '¥'}{stock.price.toFixed(2)}
        </div>
        <div className="mb-detail-chg" style={{color}}>
          <span>{up ? '+' : ''}{(stock.price * stock.changePct / 100).toFixed(2)}</span>
          <span className="pct" style={{ background: up ? 'var(--up-bg)' : 'var(--down-bg)' }}>
            {up ? '▲' : '▼'} {stock.changePct.toFixed(2)}%
          </span>
        </div>
      </div>

      <div className="mb-actions">
        <button className="mb-action-btn primary"
          onClick={() => location.href = `个股详情 - NVDA.html#${stock.code}`}>
          <Icon name="trend" size={13}/> 打开详情
        </button>
        <button className={`mb-action-btn ${inCollections.size > 0 ? 'on' : ''}`}
          onClick={() => setShowAddPanel(v => !v)}>
          <Icon name="plus" size={13}/> 加入合集{inCollections.size > 0 ? ` (${inCollections.size})` : ''}
        </button>
        <button className={`mb-action-btn ${starred ? 'on' : ''}`} onClick={onToggleStar}>
          <Icon name="star" size={13}/> {starred ? '已关注' : '关注'}
        </button>
      </div>

      <div className="mb-detail-body">
        {showAddPanel && (
          <div className="mb-detail-section" style={{ background: 'var(--bg-sunken)' }}>
            <div className="mb-detail-title">
              <span>加入到合集</span>
              <button onClick={() => setShowAddPanel(false)} style={{fontSize:11, color:'var(--text-3)'}}>收起 ✕</button>
            </div>
            <div className="mb-add-picker">
              {collections.map(c => (
                <div key={c.id}
                  className={`mb-add-row ${inCollections.has(c.id) ? 'included' : ''}`}
                  onClick={() => onAddToCollection(c.id)}>
                  <div className="mb-add-emoji" style={{ background: `var(--col-${c.color})` }}>{c.emoji}</div>
                  <div className="mb-add-info">
                    <div className="mb-add-name">{c.name}</div>
                    <div className="mb-add-desc">{c.count} 只 · {c.desc}</div>
                  </div>
                  <div className="mb-add-check">
                    {inCollections.has(c.id) && <Icon name="arrowUp" size={11} style={{transform:'rotate(135deg)'}}/>}
                  </div>
                </div>
              ))}
            </div>
            <div className="mb-new-collection">
              <input placeholder="+ 新建合集..." value={newColName} onChange={e => setNewColName(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && newColName.trim()) { onCreateCollection(newColName.trim()); setNewColName(''); } }}/>
              <button onClick={() => { if (newColName.trim()) { onCreateCollection(newColName.trim()); setNewColName(''); } }}>创建</button>
            </div>
          </div>
        )}

        <div className="mb-detail-section">
          <div className="mb-detail-title">
            <span>走势图</span>
            <div className="mb-mini-range">
              {['1D','5D','1M','3M','1Y','5Y'].map(r => (
                <button key={r} className={range === r ? 'active' : ''} onClick={() => setRange(r)}>{r}</button>
              ))}
            </div>
          </div>
          <div className="mb-mini-chart">
            <MiniSpark points={history} color={color}/>
          </div>
          <div style={{display:'flex', justifyContent:'space-between', fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)'}}>
            <span>低 {isUS?'$':'¥'}{Math.min(...history).toFixed(2)}</span>
            <span>高 {isUS?'$':'¥'}{Math.max(...history).toFixed(2)}</span>
          </div>
        </div>

        <div className="mb-detail-section">
          <div className="mb-detail-title">核心指标</div>
          <div className="mb-kv-grid">
            <div className="mb-kv"><span className="k">市值</span><span className="v">{formatMarketCap(stock.marketCap, isUS)}</span></div>
            <div className="mb-kv"><span className="k">成交量</span><span className="v">{stock.volume}{isUS?'M':'亿'}</span></div>
            <div className="mb-kv"><span className="k">PE (TTM)</span><span className="v" style={{color: stock.pe < 0 ? 'var(--down)' : 'inherit'}}>{stock.pe.toFixed(1)}</span></div>
            <div className="mb-kv"><span className="k">PB</span><span className="v">{stock.pb.toFixed(1)}</span></div>
            <div className="mb-kv"><span className="k">ROE</span><span className="v" style={{color: stock.roe < 0 ? 'var(--down)' : 'inherit'}}>{stock.roe.toFixed(1)}%</span></div>
            <div className="mb-kv"><span className="k">股息率</span><span className="v">{stock.dividend.toFixed(1)}%</span></div>
            <div className="mb-kv"><span className="k">成交额</span><span className="v">{stock.turnover}{isUS?'M':'亿'}</span></div>
            <div className="mb-kv"><span className="k">换手率</span><span className="v">{(stock.volume * 100 / stock.marketCap).toFixed(2)}%</span></div>
          </div>
        </div>

        <div className="mb-detail-section">
          <div className="mb-detail-title">基本信息</div>
          <div className="mb-about">
            {stock.name}({stock.code})是{isUS ? '美股' : 'A股'}{stock.sector}板块的{stock.industry}龙头企业之一。
            上市于 {stock.listDate},当前市值 {formatMarketCap(stock.marketCap, isUS)},属于该行业核心标的。
          </div>
          <div className="mb-meta-row">
            <div className="itm"><span className="k">交易所</span> {stock.exchange}</div>
            <div className="itm"><span className="k">上市日</span> {stock.listDate}</div>
            <div className="itm"><span className="k">币种</span> {isUS ? 'USD' : 'CNY'}</div>
          </div>
        </div>

        <div className="mb-detail-section">
          <div className="mb-detail-title">52 周区间</div>
          <div style={{position:'relative', height: 32, padding: '8px 0'}}>
            <div style={{position:'absolute', left: 0, right: 0, top: 16, height: 4, background: 'var(--bg-sunken)', borderRadius: 2}}>
              <div style={{position:'absolute', left: '25%', top: -4, bottom: -4, width: 3, background: color, borderRadius: 2}}/>
            </div>
            <div style={{display:'flex', justifyContent:'space-between', position:'absolute', bottom:-4, left:0, right:0, fontSize: 10, fontFamily:'var(--font-mono)', color: 'var(--text-3)'}}>
              <span>{(stock.price * 0.72).toFixed(2)}</span>
              <span style={{color:'var(--text)', fontWeight:600}}>当前 {stock.price.toFixed(2)}</span>
              <span>{(stock.price * 1.38).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MarketBrowser() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const [market, setMarket] = useState('A');
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState('全部');
  const [sortKey, setSortKey] = useState('marketCap');
  const [sortDir, setSortDir] = useState('desc');
  const [priceRange, setPriceRange] = useState([null, null]);
  const [mcapRange, setMcapRange] = useState([null, null]);
  const [peRange, setPeRange] = useState([null, null]);
  const [chgRange, setChgRange] = useState([null, null]);
  const [preset, setPreset] = useState(null);
  const [selected, setSelected] = useState(null);
  const [starred, setStarred] = useState(() => new Set(['NVDA','600519','300750']));
  const [collections, setCollections] = useState(window.STOCK_DATA.collections);
  const [toast, setToast] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [colsOpen, setColsOpen] = useState(false);
  // Column visibility — 默认隐藏价格/涨跌幅等实时数据
  const [visibleCols, setVisibleCols] = useState(() => new Set(['marketCap','industry','pe']));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    if (toast) { const t = setTimeout(() => setToast(null), 1800); return () => clearTimeout(t); }
  }, [toast]);

  const isUS = market === 'US';
  const allStocks = isUS ? window.MARKET_UNIVERSE.usStocks : window.MARKET_UNIVERSE.aStocks;
  const sectors = isUS ? window.ALL_SECTORS_US : window.ALL_SECTORS_A;

  // Presets
  const applyPreset = (p) => {
    if (preset === p) { setPreset(null); setPriceRange([null,null]); setMcapRange([null,null]); setPeRange([null,null]); setChgRange([null,null]); return; }
    setPreset(p);
    setPriceRange([null,null]); setMcapRange([null,null]); setPeRange([null,null]); setChgRange([null,null]);
    if (p === 'bluechip') setMcapRange([isUS ? 1000 : 5000, null]);
    if (p === 'hot') setChgRange([3, null]);
    if (p === 'dropping') setChgRange([null, -2]);
    if (p === 'lowpe') setPeRange([0, 15]);
    if (p === 'dividend') {/* handled separately */}
  };

  // Filtering
  const filtered = useMemo(() => {
    let list = allStocks.filter(s => {
      if (query) {
        const q = query.toLowerCase();
        if (!s.code.toLowerCase().includes(q) && !s.name.toLowerCase().includes(q)) return false;
      }
      if (sector !== '全部' && s.sector !== sector) return false;
      if (priceRange[0] != null && s.price < priceRange[0]) return false;
      if (priceRange[1] != null && s.price > priceRange[1]) return false;
      if (mcapRange[0] != null && s.marketCap < mcapRange[0]) return false;
      if (mcapRange[1] != null && s.marketCap > mcapRange[1]) return false;
      if (peRange[0] != null && s.pe < peRange[0]) return false;
      if (peRange[1] != null && s.pe > peRange[1]) return false;
      if (chgRange[0] != null && s.changePct < chgRange[0]) return false;
      if (chgRange[1] != null && s.changePct > chgRange[1]) return false;
      if (preset === 'dividend' && s.dividend < 3) return false;
      if (preset === 'starred' && !starred.has(s.code)) return false;
      return true;
    });

    list.sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      if (typeof va === 'string') return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      return sortDir === 'asc' ? va - vb : vb - va;
    });

    return list;
  }, [allStocks, query, sector, sortKey, sortDir, priceRange, mcapRange, peRange, chgRange, preset, starred]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  const toggleStar = (code) => {
    setStarred(prev => {
      const n = new Set(prev);
      if (n.has(code)) { n.delete(code); setToast({ type: 'unstar', msg: `已取消关注 ${code}` }); }
      else { n.add(code); setToast({ type: 'star', msg: `已加入关注列表` }); }
      return n;
    });
  };

  // collections helpers
  const inCollections = useMemo(() => {
    if (!selected) return new Set();
    return new Set(collections.filter(c => c.stocks.includes(selected.code)).map(c => c.id));
  }, [collections, selected]);

  const handleAddToCollection = (cid) => {
    if (!selected) return;
    setCollections(prev => prev.map(c => {
      if (c.id !== cid) return c;
      const has = c.stocks.includes(selected.code);
      const ns = has ? c.stocks.filter(x => x !== selected.code) : [...c.stocks, selected.code];
      setToast({ type: 'col', msg: has ? `已从「${c.name}」移除` : `已加入「${c.name}」` });
      return { ...c, stocks: ns, count: ns.length };
    }));
  };

  const handleCreateCollection = (name) => {
    if (!selected) return;
    const emojis = ['🎯','💎','🚀','📊','🌟','🎨'];
    const colors = ['violet','teal','amber','rose','blue','yellow'];
    const id = 'c' + (Date.now().toString().slice(-6));
    const newCol = {
      id, name, emoji: emojis[collections.length % emojis.length],
      color: colors[collections.length % colors.length], count: 1,
      desc: '自定义合集', stocks: [selected.code]
    };
    setCollections(prev => [...prev, newCol]);
    setToast({ type: 'col', msg: `已创建「${name}」并加入` });
  };

  const presets = [
    { id: 'starred', label: '仅关注', em: '⭐' },
    { id: 'bluechip', label: '蓝筹股', em: '💎' },
    { id: 'hot', label: '强势股 +3%', em: '🔥' },
    { id: 'dropping', label: '超跌股 -2%', em: '🧊' },
    { id: 'lowpe', label: '低估值 PE<15', em: '🎯' },
    { id: 'dividend', label: '高股息 >3%', em: '💰' },
  ];

  const toggleCol = (k) => {
    setVisibleCols(prev => {
      const n = new Set(prev);
      if (n.has(k)) n.delete(k); else n.add(k);
      return n;
    });
  };

  const ALL_COLS = [
    { key: 'price', label: '最新价', sortable: true },
    { key: 'changePct', label: '涨跌幅', sortable: true },
    { key: 'volume', label: '成交量', sortable: true },
    { key: 'marketCap', label: '市值', sortable: true },
    { key: 'pe', label: 'PE', sortable: true },
    { key: 'roe', label: 'ROE', sortable: true },
    { key: 'dividend', label: '股息率', sortable: true },
    { key: 'industry', label: '行业', sortable: false },
  ];

  // Count active filters
  const activeFilterCount = [
    query,
    sector !== '全部' ? sector : null,
    preset,
    priceRange[0] != null || priceRange[1] != null ? '价格' : null,
    mcapRange[0] != null || mcapRange[1] != null ? '市值' : null,
    peRange[0] != null || peRange[1] != null ? 'PE' : null,
    chgRange[0] != null || chgRange[1] != null ? '涨跌' : null,
  ].filter(Boolean).length;

  // Pagination — show all by default, no per-page cap when no filters
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(50);
  useEffect(() => { setPage(1); }, [query, sector, preset, priceRange, mcapRange, peRange, chgRange, market]);
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="mb-page">
      <MBTopbar dark={dark} onToggleTheme={() => setDark(v => !v)}/>

      <div className="mb-shell">
        <div className="mb-main">
          {/* Hero — compact */}
          <div className="mb-hero">
            <h1>
              全市场股票
              <span className="total">{allStocks.length} 只</span>
            </h1>
            <div className="mb-market-toggle">
              <button className={market === 'A' ? 'active' : ''} onClick={() => setMarket('A')}>
                🇨🇳 A股 <span className="cnt">{window.MARKET_UNIVERSE.aStocks.length}</span>
              </button>
              <button className={market === 'US' ? 'active' : ''} onClick={() => setMarket('US')}>
                🇺🇸 美股 <span className="cnt">{window.MARKET_UNIVERSE.usStocks.length}</span>
              </button>
            </div>
          </div>

          {/* Filters — always-visible search, collapsible details */}
          <div className="mb-filters">
            <div className="mb-filter-row">
              <div className="mb-search">
                <Icon name="search" size={15} style={{color:'var(--text-3)'}}/>
                <input
                  placeholder={`搜索 ${allStocks.length} 只股票(代码 / 名称 / 拼音)`}
                  value={query} onChange={e => setQuery(e.target.value)}
                />
                {query && <button onClick={() => setQuery('')} style={{color:'var(--text-3)', padding: 2}}>
                  <Icon name="close" size={13}/>
                </button>}
                <span className="kbd">/</span>
              </div>
              <button
                className={`mb-filter-toggle ${filtersOpen || activeFilterCount > (query ? 1 : 0) ? 'active' : ''}`}
                onClick={() => setFiltersOpen(v => !v)}
                title="展开筛选">
                <Icon name="filter" size={13}/>
                <span>筛选</span>
                {activeFilterCount > 0 && <span className="mb-filter-count">{activeFilterCount}</span>}
                <Icon name="chevronDown" size={12} style={{transform: filtersOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s', opacity: 0.5}}/>
              </button>
              <div style={{position: 'relative'}}>
                <button
                  className={`mb-filter-toggle ${colsOpen ? 'active' : ''}`}
                  onClick={() => setColsOpen(v => !v)}
                  title="显示/隐藏列">
                  <span style={{fontSize: 14}}>⋮</span>
                  <span>列</span>
                  <span className="mb-filter-count" style={{background:'var(--bg-sunken)', color:'var(--text-3)'}}>{visibleCols.size}</span>
                </button>
                {colsOpen && (
                  <>
                    <div style={{position:'fixed', inset: 0, zIndex: 20}} onClick={() => setColsOpen(false)}/>
                    <div className="mb-col-menu">
                      <div className="mb-col-menu-head">选择要显示的列</div>
                      {ALL_COLS.map(c => (
                        <label key={c.key} className="mb-col-item">
                          <input type="checkbox" checked={visibleCols.has(c.key)} onChange={() => toggleCol(c.key)}/>
                          <span>{c.label}</span>
                          {['price','changePct','volume'].includes(c.key) && <span className="mb-col-live">实时</span>}
                        </label>
                      ))}
                      <div className="mb-col-presets">
                        <button onClick={() => setVisibleCols(new Set(['marketCap','industry','pe']))}>基础</button>
                        <button onClick={() => setVisibleCols(new Set(['price','changePct','volume','marketCap']))}>行情</button>
                        <button onClick={() => setVisibleCols(new Set(['pe','roe','dividend','marketCap','industry']))}>基本面</button>
                        <button onClick={() => setVisibleCols(new Set(ALL_COLS.map(c => c.key)))}>全部</button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {filtersOpen && <><div className="mb-filter-row">
              <span className="mb-chip-label">行业</span>
              {sectors.map(s => (
                <button key={s} className={`mb-chip ${sector === s ? 'active' : ''}`} onClick={() => setSector(s)}>
                  {s}
                </button>
              ))}
            </div>

            <div className="mb-range-group">
              <div className="mb-range">
                <div className="mb-range-head">
                  <span>价格 ({isUS ? 'USD' : 'CNY'})</span>
                  <span className="val">
                    {priceRange[0] ?? '-'} ~ {priceRange[1] ?? '-'}
                  </span>
                </div>
                <div className="mb-range-inputs">
                  <input type="number" placeholder="最低" value={priceRange[0] ?? ''}
                    onChange={e => setPriceRange([e.target.value ? +e.target.value : null, priceRange[1]])}/>
                  <span className="dash">—</span>
                  <input type="number" placeholder="最高" value={priceRange[1] ?? ''}
                    onChange={e => setPriceRange([priceRange[0], e.target.value ? +e.target.value : null])}/>
                </div>
              </div>

              <div className="mb-range">
                <div className="mb-range-head">
                  <span>市值 (亿{isUS ? ' USD' : ''})</span>
                  <span className="val">
                    {mcapRange[0] ?? '-'} ~ {mcapRange[1] ?? '-'}
                  </span>
                </div>
                <div className="mb-range-inputs">
                  <input type="number" placeholder="最低" value={mcapRange[0] ?? ''}
                    onChange={e => setMcapRange([e.target.value ? +e.target.value : null, mcapRange[1]])}/>
                  <span className="dash">—</span>
                  <input type="number" placeholder="最高" value={mcapRange[1] ?? ''}
                    onChange={e => setMcapRange([mcapRange[0], e.target.value ? +e.target.value : null])}/>
                </div>
              </div>

              <div className="mb-range">
                <div className="mb-range-head">
                  <span>市盈率 PE</span>
                  <span className="val">
                    {peRange[0] ?? '-'} ~ {peRange[1] ?? '-'}
                  </span>
                </div>
                <div className="mb-range-inputs">
                  <input type="number" placeholder="最低" value={peRange[0] ?? ''}
                    onChange={e => setPeRange([e.target.value ? +e.target.value : null, peRange[1]])}/>
                  <span className="dash">—</span>
                  <input type="number" placeholder="最高" value={peRange[1] ?? ''}
                    onChange={e => setPeRange([peRange[0], e.target.value ? +e.target.value : null])}/>
                </div>
              </div>

              <div className="mb-range">
                <div className="mb-range-head">
                  <span>涨跌幅 %</span>
                  <span className="val">
                    {chgRange[0] ?? '-'} ~ {chgRange[1] ?? '-'}
                  </span>
                </div>
                <div className="mb-range-inputs">
                  <input type="number" placeholder="最低" value={chgRange[0] ?? ''}
                    onChange={e => setChgRange([e.target.value ? +e.target.value : null, chgRange[1]])}/>
                  <span className="dash">—</span>
                  <input type="number" placeholder="最高" value={chgRange[1] ?? ''}
                    onChange={e => setChgRange([chgRange[0], e.target.value ? +e.target.value : null])}/>
                </div>
              </div>
            </div>

            <div className="mb-preset-row">
              <span className="mb-chip-label" style={{marginRight: 2}}>快速筛选</span>
              {presets.map(p => (
                <button key={p.id} className={`mb-preset ${preset === p.id ? 'active' : ''}`}
                  onClick={() => applyPreset(p.id)}
                  style={preset === p.id ? { background: 'var(--accent-bg)', color: 'var(--accent)', borderColor: 'color-mix(in oklch, var(--accent) 30%, transparent)' } : {}}>
                  <span className="em">{p.em}</span> {p.label}
                </button>
              ))}
              {(query || sector !== '全部' || preset || priceRange[0] || priceRange[1] || mcapRange[0] || mcapRange[1] || peRange[0] || peRange[1] || chgRange[0] || chgRange[1]) && (
                <button className="mb-preset" style={{color:'var(--down)'}}
                  onClick={() => { setQuery(''); setSector('全部'); setPreset(null); setPriceRange([null,null]); setMcapRange([null,null]); setPeRange([null,null]); setChgRange([null,null]); }}>
                  ✕ 清除全部
                </button>
              )}
            </div></>}
          </div>

          {/* Results bar */}
          <div className="mb-results-bar">
            <div>
              共 <strong>{filtered.length}</strong> 只股票
              {activeFilterCount > 0 && <span style={{color:'var(--accent)', marginLeft: 8, fontSize: 12}}>· 已应用 {activeFilterCount} 个筛选</span>}
              {filtered.length > perPage && <span style={{color:'var(--text-3)', marginLeft: 8}}>· 第 {(page-1)*perPage + 1}-{Math.min(page*perPage, filtered.length)} 条</span>}
            </div>
            <div style={{display:'flex', gap: 10, alignItems: 'center'}}>
              <span style={{fontSize: 12, color:'var(--text-3)'}}>每页:</span>
              <select value={perPage} onChange={e => setPerPage(+e.target.value)}
                style={{padding:'5px 8px', fontSize: 12, background: 'var(--bg-elev)', border: '1px solid var(--border)', borderRadius: 6, color:'var(--text)'}}>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
                <option value={9999}>全部</option>
              </select>
              <span style={{fontSize: 12, color:'var(--text-3)', marginLeft: 8}}>排序:</span>
              <select value={sortKey} onChange={e => setSortKey(e.target.value)}
                style={{padding:'5px 8px', fontSize: 12, background: 'var(--bg-elev)', border: '1px solid var(--border)', borderRadius: 6, color:'var(--text)'}}>
                <option value="marketCap">市值</option>
                <option value="changePct">涨跌幅</option>
                <option value="price">价格</option>
                <option value="volume">成交量</option>
                <option value="pe">PE</option>
                <option value="roe">ROE</option>
                <option value="dividend">股息率</option>
                <option value="name">名称</option>
              </select>
              <button onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')}
                style={{padding:'5px 10px', fontSize: 12, background: 'var(--bg-elev)', border: '1px solid var(--border)', borderRadius: 6, color:'var(--text-2)'}}>
                {sortDir === 'desc' ? '↓ 降序' : '↑ 升序'}
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="mb-table-wrap">
            {paged.length === 0 ? (
              <div className="mb-empty">
                <div className="icon">🔍</div>
                <div className="title">没有找到匹配的股票</div>
                <div>尝试调整筛选条件或清除全部筛选</div>
              </div>
            ) : (
              <>
              <table className="mb-table">
                <thead>
                  <tr>
                    <th style={{width: 28}}></th>
                    <th onClick={() => toggleSort('name')} className={sortKey === 'name' ? 'sorted' : ''}>
                      股票 {sortKey === 'name' && <span className="sort-ic">{sortDir === 'desc' ? '↓' : '↑'}</span>}
                    </th>
                    {ALL_COLS.filter(c => visibleCols.has(c.key)).map(c => (
                      <th key={c.key}
                          onClick={c.sortable ? () => toggleSort(c.key) : undefined}
                          className={sortKey === c.key ? 'sorted' : ''}
                          style={c.key === 'industry' ? {textAlign: 'left'} : {}}>
                        {c.label} {c.sortable && sortKey === c.key && <span className="sort-ic">{sortDir === 'desc' ? '↓' : '↑'}</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paged.map(s => {
                    const up = s.changePct >= 0;
                    const color = up ? 'var(--up)' : 'var(--down)';
                    const isSel = selected?.code === s.code;
                    const isStarred = starred.has(s.code);
                    return (
                      <tr key={s.code} className={isSel ? 'selected' : ''} onClick={() => setSelected(s)}>
                        <td style={{padding: '0 4px 0 10px'}}>
                          <button className={`mb-star ${isStarred ? 'on' : ''}`}
                            onClick={(e) => { e.stopPropagation(); toggleStar(s.code); }}>
                            <Icon name="star" size={14} style={{fill: isStarred ? 'currentColor' : 'none'}}/>
                          </button>
                        </td>
                        <td>
                          <div style={{display:'flex', flexDirection:'column', gap: 2}}>
                            <span className="mb-name">{s.name}</span>
                            <span className="mb-code">{s.code} <span className="mb-exchange">· {s.exchange}</span></span>
                          </div>
                        </td>
                        {visibleCols.has('price') && <td>{isUS?'$':'¥'}{s.price.toFixed(2)}</td>}
                        {visibleCols.has('changePct') && (
                          <td style={{color, fontWeight: 600}}>
                            {up ? '+' : ''}{s.changePct.toFixed(2)}%
                          </td>
                        )}
                        {visibleCols.has('volume') && <td>{s.volume}{isUS?'M':'亿'}</td>}
                        {visibleCols.has('marketCap') && <td>{formatMarketCap(s.marketCap, isUS)}</td>}
                        {visibleCols.has('pe') && <td style={{color: s.pe < 0 ? 'var(--down)' : 'inherit'}}>{s.pe.toFixed(1)}</td>}
                        {visibleCols.has('roe') && <td style={{color: s.roe < 0 ? 'var(--down)' : 'inherit'}}>{s.roe.toFixed(1)}%</td>}
                        {visibleCols.has('dividend') && <td style={{color: s.dividend >= 3 ? 'var(--up)' : 'inherit'}}>{s.dividend.toFixed(1)}%</td>}
                        {visibleCols.has('industry') && <td style={{textAlign: 'left', color: 'var(--text-2)', fontFamily: 'var(--font-sans)'}}>{s.industry}</td>}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="mb-pagination">
                <div>共 {filtered.length} 条 · 每页 {perPage} 条</div>
                <div style={{display:'flex', alignItems:'center'}}>
                  <button disabled={page === 1} onClick={() => setPage(1)}>« 首页</button>
                  <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
                  {Array.from({length: Math.min(5, pages)}, (_, i) => {
                    const p = Math.max(1, Math.min(pages - 4, page - 2)) + i;
                    return p <= pages ? (
                      <button key={p} className={page === p ? 'active' : ''} onClick={() => setPage(p)}>{p}</button>
                    ) : null;
                  })}
                  <button disabled={page === pages} onClick={() => setPage(p => p + 1)}>›</button>
                  <button disabled={page === pages} onClick={() => setPage(pages)}>末页 »</button>
                </div>
              </div>
              </>
            )}
          </div>
        </div>

        {/* Right detail drawer */}
        {selected && (
          <>
            <div className="mb-detail-scrim" onClick={() => setSelected(null)}/>
            <StockDetailPanel
              stock={selected}
              onClose={() => setSelected(null)}
              isUS={isUS}
              starred={starred.has(selected.code)}
              onToggleStar={() => toggleStar(selected.code)}
              collections={collections}
              inCollections={inCollections}
              onAddToCollection={handleAddToCollection}
              onCreateCollection={handleCreateCollection}
            />
          </>
        )}
      </div>

      {toast && (
        <div className="mb-toast">
          <span>{toast.type === 'star' ? '⭐' : toast.type === 'unstar' ? '☆' : '✓'}</span>
          {toast.msg}
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<MarketBrowser/>);
