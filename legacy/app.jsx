// Main app
const { useState, useEffect, useMemo } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "density": "comfortable",
  "accentHue": 28,
  "showHeatmap": true,
  "realtime": true,
  "market_default": "A"
}/*EDITMODE-END*/;

function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const [market, setMarket] = useState(TWEAK_DEFAULTS.market_default || 'A');
  const [activeCollection, setActiveCollection] = useState('all');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerStock, setDrawerStock] = useState(null);
  const [flashes, setFlashes] = useState({});
  const [stocksState, setStocksState] = useState({
    a: window.STOCK_DATA.aStocks,
    us: window.STOCK_DATA.usStocks,
  });
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULTS);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  // Tweaks mode integration
  useEffect(() => {
    const onMsg = (e) => {
      if (e.data?.type === '__activate_edit_mode') setTweaksOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweaksOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const updateTweak = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*');
  };

  // Simulated realtime
  useEffect(() => {
    if (!tweaks.realtime) return;
    const id = setInterval(() => {
      setStocksState(prev => {
        const updateList = (list) => list.map(s => {
          if (Math.random() > 0.3) return s;
          const delta = (Math.random() - 0.48) * 0.3;
          const newPrice = +(s.price * (1 + delta / 100)).toFixed(2);
          const newChange = +(newPrice - (s.price - s.change)).toFixed(2);
          const newPct = +(newChange / (s.price - s.change) * 100).toFixed(2);
          setFlashes(f => ({ ...f, [s.code]: delta }));
          setTimeout(() => setFlashes(f => { const n = {...f}; delete n[s.code]; return n; }), 800);
          return { ...s, price: newPrice, change: newChange, changePct: newPct };
        });
        return { a: updateList(prev.a), us: updateList(prev.us) };
      });
    }, 2500);
    return () => clearInterval(id);
  }, [tweaks.realtime]);

  const currentStocks = market === 'US' ? stocksState.us :
                       market === 'CROSS' ? [...stocksState.a.slice(0, 6), ...stocksState.us.slice(0, 6)] :
                       stocksState.a;

  const openStock = (s) => { setDrawerStock(s); setDrawerOpen(true); };
  const closeDrawer = () => setDrawerOpen(false);
  const toggleStar = (code) => {
    setStocksState(prev => ({
      a: prev.a.map(s => s.code === code ? { ...s, star: !s.star } : s),
      us: prev.us.map(s => s.code === code ? { ...s, star: !s.star } : s),
    }));
  };

  // Filter by collection
  const filteredStocks = useMemo(() => {
    if (activeCollection === 'all') return currentStocks;
    if (activeCollection === 'watch') return currentStocks.filter(s => s.star);
    const col = window.STOCK_DATA.collections.find(c => c.id === activeCollection);
    if (col) return currentStocks.filter(s => col.stocks.includes(s.code));
    return currentStocks;
  }, [activeCollection, currentStocks]);

  const activeColObj = window.STOCK_DATA.collections.find(c => c.id === activeCollection);
  const collectionTitle = activeCollection === 'all' ? (market === 'US' ? '美股全市场' : market === 'CROSS' ? '中美股对照' : 'A股全市场')
    : activeCollection === 'watch' ? '我的自选'
    : activeCollection === 'sectors' ? '板块热力图'
    : activeCollection === 'ranking' ? '涨跌幅排行'
    : activeCollection === 'capital' ? '资金流向'
    : activeColObj?.name || '全部';

  return (
    <div className="app">
      <Topbar market={market} setMarket={setMarket} dark={dark} setDark={setDark} onStockClick={openStock}/>

      <div className="main">
        <Sidebar activeCollection={activeCollection} setActiveCollection={setActiveCollection}
          market={market} onStockClick={openStock}/>

        <div className="content">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.4px' }}>
                {activeColObj && <span style={{ marginRight: 10, fontSize: 22 }}>{activeColObj.emoji}</span>}
                {collectionTitle}
              </div>
              <div className="text-3 text-sm" style={{marginTop: 4}}>
                {activeColObj ? activeColObj.desc : `实时追踪 ${filteredStocks.length} 只股票 · 数据延迟 <1s`}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="icon-btn" title="筛选"><Icon name="filter" size={16}/></button>
              <button className="icon-btn" title="添加"><Icon name="plus" size={16}/></button>
            </div>
          </div>

          <IndexRow market={market}/>

          {/* Main table */}
          <div className="card mb-6">
            <div className="card-head">
              <div className="card-title">股票列表 ({filteredStocks.length})</div>
              <div className="tab-strip">
                <button className="active">价格</button>
                <button>基本面</button>
                <button>技术面</button>
                <button>资金</button>
              </div>
            </div>
            <div style={{ maxHeight: 520, overflowY: 'auto' }}>
              <StockTable stocks={filteredStocks} onStockClick={openStock} onToggleStar={toggleStar} flashes={flashes}/>
            </div>
          </div>

          {/* Heatmap */}
          {tweaks.showHeatmap && (
            <div className="card mb-6">
              <div className="card-head">
                <div className="card-title">板块热力图</div>
                <div className="text-3 text-xs">今日 · 按涨跌幅着色 · 点击下钻</div>
              </div>
              <div className="card-body">
                <Heatmap/>
              </div>
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div className="sidebar-right">
          <div className="mb-6">
            <div className="section-head">
              <span className="section-title">涨幅榜</span>
              <span className="section-action">查看全部 →</span>
            </div>
            <Ranking stocks={currentStocks} type="up"/>
          </div>

          <div className="mb-6">
            <div className="section-head">
              <span className="section-title">跌幅榜</span>
              <span className="section-action">查看全部 →</span>
            </div>
            <Ranking stocks={currentStocks} type="down"/>
          </div>

          <div className="mb-6">
            <div className="section-head">
              <span className="section-title">资金流向</span>
            </div>
            <CapitalFlow/>
          </div>

          <div className="mb-6">
            <div className="section-head">
              <span className="section-title">市场资讯</span>
              <span className="section-action">更多 →</span>
            </div>
            <NewsFeed/>
          </div>
        </div>
      </div>

      <StockDrawer stock={drawerStock} open={drawerOpen} onClose={closeDrawer}/>

      {/* Tweaks panel */}
      <div className={`tweaks-panel ${tweaksOpen ? 'open' : ''}`}>
        <h3>Tweaks</h3>
        <div className="tweak-row">
          <span>实时数据模拟</span>
          <div className={`switch ${tweaks.realtime ? 'on' : ''}`}
            onClick={() => updateTweak('realtime', !tweaks.realtime)}/>
        </div>
        <div className="tweak-row">
          <span>显示热力图</span>
          <div className={`switch ${tweaks.showHeatmap ? 'on' : ''}`}
            onClick={() => updateTweak('showHeatmap', !tweaks.showHeatmap)}/>
        </div>
        <div className="tweak-row">
          <span>深色模式</span>
          <div className={`switch ${dark ? 'on' : ''}`} onClick={() => setDark(!dark)}/>
        </div>
        <div className="tweak-row" style={{flexDirection:'column', alignItems:'stretch', gap:8}}>
          <span>默认市场</span>
          <div className="market-tabs" style={{alignSelf: 'stretch'}}>
            {['A','US','CROSS'].map(m => (
              <button key={m} className={`market-tab ${tweaks.market_default === m ? 'active' : ''}`}
                style={{flex: 1}}
                onClick={() => { updateTweak('market_default', m); setMarket(m); }}>
                {m === 'A' ? 'A股' : m === 'US' ? '美股' : '对比'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
