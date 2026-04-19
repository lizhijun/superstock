// Topbar with market switcher, search
function Topbar({ market, setMarket, dark, setDark, onStockClick }) {
  const [q, setQ] = React.useState('');
  const [focus, setFocus] = React.useState(false);
  const allStocks = [...window.STOCK_DATA.aStocks, ...window.STOCK_DATA.usStocks];
  const results = q ? allStocks.filter(s =>
    s.name.toLowerCase().includes(q.toLowerCase()) ||
    s.code.toLowerCase().includes(q.toLowerCase())
  ).slice(0, 8) : [];

  return (
    <div className="topbar">
      <div className="logo">
        <div className="logo-mark">T</div>
        <span>Terminal</span>
      </div>

      <div className="market-tabs">
        <button className={`market-tab ${market === 'A' ? 'active' : ''}`} onClick={() => setMarket('A')}>A 股</button>
        <button className={`market-tab ${market === 'US' ? 'active' : ''}`} onClick={() => setMarket('US')}>美 股</button>
        <button className={`market-tab ${market === 'CROSS' ? 'active' : ''}`} onClick={() => setMarket('CROSS')}>中 美 对 比</button>
      </div>

      <div className="search" onClick={(e) => e.currentTarget.querySelector('input')?.focus()}>
        <Icon name="search" size={15} style={{ color: 'var(--text-3)' }}/>
        <input
          placeholder="搜索股票代码、名称或拼音"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setTimeout(() => setFocus(false), 200)}
        />
        <span className="kbd">⌘K</span>
        {focus && q && results.length > 0 && (
          <div className="search-results">
            {results.map(s => (
              <div key={s.code} className="search-result" onMouseDown={() => { onStockClick(s); setQ(''); }}>
                <div className="sr-code">{s.code}</div>
                <div className="sr-name">{s.name}</div>
                <div className={`sr-price ${upDn(s.changePct)}`}>{fmtPct(s.changePct)}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="top-status">
        <div className="flex items-center gap-2">
          <div className="status-dot"/>
          <span>{market === 'US' ? 'NYSE 开盘' : '沪深 交易中'}</span>
        </div>
        <span className="mono">{new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
      </div>

      <button className="icon-btn" onClick={() => setDark(!dark)} title="切换主题">
        <Icon name={dark ? 'sun' : 'moon'} size={16}/>
      </button>
      <button className="icon-btn"><Icon name="bell" size={16}/></button>
      <button className="icon-btn"><Icon name="settings" size={16}/></button>
    </div>
  );
}

// Sidebar — collections (playlist style) + 自选
function Sidebar({ activeCollection, setActiveCollection, market, onStockClick }) {
  const collections = window.STOCK_DATA.collections;
  const allStocks = [...window.STOCK_DATA.aStocks, ...window.STOCK_DATA.usStocks];
  const starred = allStocks.filter(s => s.star).slice(0, 8);

  return (
    <div className="sidebar-left">
      <div className="sidebar-head">
        <span className="section-title">核心导航</span>
      </div>
      <div style={{ padding: '0 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {[
          { id: 'all', label: '全部市场', icon: '🌐', active: activeCollection === 'all' },
          { id: 'watch', label: '我的自选', icon: '⭐', active: activeCollection === 'watch', badge: starred.length },
          { id: 'sectors', label: '板块热力图', icon: '🔥', active: activeCollection === 'sectors' },
          { id: 'ranking', label: '涨跌排行', icon: '📊', active: activeCollection === 'ranking' },
          { id: 'capital', label: '资金流向', icon: '💵', active: activeCollection === 'capital' },
        ].map(item => (
          <div key={item.id}
            className={`collection-item ${item.active ? 'active' : ''}`}
            onClick={() => setActiveCollection(item.id)}>
            <div className="collection-cover" style={{ background: 'var(--bg-sunken)', fontSize: 16 }}>
              {item.icon}
            </div>
            <div className="collection-info">
              <div className="collection-name">{item.label}</div>
            </div>
            {item.badge && (
              <span className="text-xs text-3 mono">{item.badge}</span>
            )}
          </div>
        ))}
      </div>

      <div className="sidebar-head">
        <span className="section-title">我的合集</span>
        <button className="new-btn" title="新建合集"><Icon name="plus" size={14}/></button>
      </div>
      <div className="collection-list">
        {collections.map(c => (
          <div key={c.id}
            className={`collection-item ${activeCollection === c.id ? 'active' : ''}`}
            onClick={() => setActiveCollection(c.id)}>
            <div className="collection-cover" style={{
              background: `var(--col-${c.color})`,
              color: 'white',
            }}>{c.emoji}</div>
            <div className="collection-info">
              <div className="collection-name">{c.name}</div>
              <div className="collection-meta">{c.count} 只 · {c.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="sidebar-head">
        <span className="section-title">最近查看</span>
      </div>
      <div className="collection-list">
        {starred.slice(0, 4).map(s => (
          <div key={s.code} className="collection-item" onClick={() => onStockClick(s)}>
            <div className="collection-cover" style={{
              background: s.changePct >= 0 ? 'var(--up-bg)' : 'var(--down-bg)',
              color: s.changePct >= 0 ? 'var(--up)' : 'var(--down)',
              fontSize: 10,
              fontFamily: 'var(--font-mono)',
              fontWeight: 600,
            }}>
              {s.code.slice(0, 3)}
            </div>
            <div className="collection-info">
              <div className="collection-name">{s.name}</div>
              <div className="collection-meta mono">{s.code}</div>
            </div>
            <span className={`pill ${upDn(s.changePct)}-bg`}>{fmtPct(s.changePct)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { Topbar, Sidebar });
