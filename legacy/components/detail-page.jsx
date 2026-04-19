// Stock detail page

function DetailPage({ stock, onBack }) {
  const [tab, setTab] = React.useState('social');
  const up = stock.changePct >= 0;
  const minutePoints = React.useMemo(() => {
    let p = stock.price - stock.change;
    return Array.from({ length: 60 }, () => {
      p = p + (Math.random() - 0.48) * (stock.price * 0.004);
      return p;
    });
  }, [stock.code]);

  const tabs = [
    { id: 'overview', label: '概览' },
    { id: 'social', label: '社媒讨论', badge: 'HOT' },
    { id: 'chart', label: '行情 K 线' },
    { id: 'financials', label: '财务估值' },
    { id: 'news', label: '公告资讯' },
    { id: 'peers', label: '同业对比' },
  ];

  return (
    <div className="detail-page">
      <div className="detail-header">
        <div className="detail-breadcrumb">
          <a href="Terminal - 股票看板.html" onClick={(e) => { e.preventDefault(); onBack?.(); }}>← 返回看板</a>
          <span>/</span>
          <span>{stock.sector}</span>
          <span>/</span>
          <span className="text-2">{stock.name}</span>
        </div>

        <div className="detail-hero">
          <div className="detail-hero-main">
            <div className="detail-name">
              <span>{stock.name}</span>
              <button className={`star-btn ${stock.star ? 'on' : ''}`} style={{ marginLeft: 4 }}>
                <Icon name="star" size={20} style={{ fill: stock.star ? 'currentColor' : 'none' }}/>
              </button>
            </div>
            <div className="detail-code">{stock.code} · {stock.sector} · {stock.code.match(/^[A-Z]/) ? 'NASDAQ' : 'SSE'}</div>
            <div className="detail-price-row">
              <div className={`detail-price ${up ? 'up' : 'down'}`}>{fmt(stock.price)}</div>
              <div className={up ? 'up' : 'down'}>
                <div className="detail-change">{fmtChange(stock.change)} &nbsp; {fmtPct(stock.changePct)}</div>
                <div className="text-3 text-xs mono" style={{marginTop: 3}}>截至 15:00 · 交易中</div>
              </div>
            </div>
          </div>
          <div className="detail-actions">
            <button className="action-btn primary"><Icon name="plus" size={14}/> 加入合集</button>
            <button className="action-btn"><Icon name="bell" size={14}/> 价格提醒</button>
            <button className="action-btn"><Icon name="trend" size={14}/> 添加对比</button>
            <button className="action-btn"><Icon name="more" size={14}/></button>
          </div>
        </div>

        <div className="detail-tabs">
          {tabs.map(t => (
            <button key={t.id} className={`detail-tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
              {t.label}
              {t.badge && <span style={{
                marginLeft: 6, padding: '1px 6px', fontSize: 10,
                background: 'var(--up-bg)', color: 'var(--up)',
                borderRadius: 8, fontWeight: 700, letterSpacing: 0.3
              }}>{t.badge}</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="detail-body">
        <div className="detail-main">
          {tab === 'social' && (
            <>
              <SocialSentiment stock={stock}/>
              <TrendingTopics stock={stock}/>
              <div className="card">
                <div className="card-head">
                  <div className="card-title">实时讨论流</div>
                  <span className="text-3 text-xs">每 30 秒更新 · 智能去重</span>
                </div>
                <div className="card-body">
                  <SocialFeed stock={stock}/>
                </div>
              </div>
            </>
          )}

          {tab !== 'social' && (
            <>
              <div className="chart-bg">
                <div className="flex items-center justify-between mb-3">
                  <div className="tab-strip">
                    <button className="active">分时</button>
                    <button>日K</button>
                    <button>周K</button>
                    <button>月K</button>
                  </div>
                  <div className="tab-strip">
                    {['1d','5d','1m','3m','1y','5y','ALL'].map(p => (
                      <button key={p}>{p}</button>
                    ))}
                  </div>
                </div>
                <AreaChart points={minutePoints} height={320} color={up ? 'var(--up)' : 'var(--down)'}/>
              </div>

              <div className="card">
                <div className="card-head"><div className="card-title">关键数据</div></div>
                <div className="card-body">
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14 }}>
                    {[
                      { l: '市盈率', v: stock.pe }, { l: '市净率', v: stock.pb },
                      { l: '总市值', v: stock.marketCap }, { l: '成交量', v: stock.volume },
                      { l: 'ROE', v: '18.2%' }, { l: '股息率', v: '2.15%' },
                    ].map(x => (
                      <div key={x.l}>
                        <div className="text-xs text-3" style={{marginBottom: 3}}>{x.l}</div>
                        <div className="mono" style={{ fontSize: 17, fontWeight: 600 }}>{x.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right rail */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <KOLOpinions stock={stock}/>
          <div className="card">
            <div className="card-head"><div className="card-title">相关新闻</div></div>
            <div className="card-body"><NewsFeed compact/></div>
          </div>
          <div className="card">
            <div className="card-head"><div className="card-title">相关股票</div></div>
            <div className="card-body">
              <div className="rank-list">
                {[...window.STOCK_DATA.aStocks, ...window.STOCK_DATA.usStocks]
                  .filter(s => s.sector === stock.sector && s.code !== stock.code).slice(0, 5).map(s => (
                  <div key={s.code} className="rank-item" onClick={() => window.__setDetail?.(s)}>
                    <div className="rank-num">·</div>
                    <div className="rank-info">
                      <div className="n">{s.name}</div>
                      <div className="c">{s.code}</div>
                    </div>
                    <div className="rank-right">
                      <div className={`pill ${upDn(s.changePct)}-bg`}>{fmtPct(s.changePct)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DetailPage });
