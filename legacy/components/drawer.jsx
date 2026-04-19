// Stock detail drawer
function StockDrawer({ stock, open, onClose }) {
  const [chartTab, setChartTab] = React.useState('minute');
  const [period, setPeriod] = React.useState('1d');

  if (!stock) return (
    <>
      <div className={`drawer-overlay ${open ? 'open' : ''}`} onClick={onClose}/>
      <div className={`drawer ${open ? 'open' : ''}`}/>
    </>
  );

  const up = stock.changePct >= 0;
  const minutePoints = React.useMemo(() => {
    let p = stock.price - stock.change;
    return Array.from({ length: 60 }, () => {
      p = p + (Math.random() - 0.48) * (stock.price * 0.004);
      return p;
    });
  }, [stock.code]);

  return (
    <>
      <div className={`drawer-overlay ${open ? 'open' : ''}`} onClick={onClose}/>
      <div className={`drawer ${open ? 'open' : ''}`}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <button className={`star-btn ${stock.star ? 'on' : ''}`}>
                <Icon name="star" size={18} style={{ fill: stock.star ? 'currentColor' : 'none' }}/>
              </button>
              <div>
                <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.3px' }}>{stock.name}</div>
                <div className="text-3 text-xs mono" style={{marginTop: 2}}>{stock.code} · {stock.sector}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="icon-btn" title="添加到合集"><Icon name="plus" size={16}/></button>
              <button className="icon-btn" title="更多"><Icon name="more" size={16}/></button>
              <button className="icon-btn" onClick={onClose}><Icon name="close" size={16}/></button>
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <div className={`${up ? 'up' : 'down'}`} style={{ fontSize: 38, fontWeight: 600, fontFamily: 'var(--font-mono)', letterSpacing: '-1px' }}>
              {fmt(stock.price)}
            </div>
            <div className={`${up ? 'up' : 'down'}`} style={{ fontSize: 15, fontFamily: 'var(--font-mono)', fontWeight: 500 }}>
              {fmtChange(stock.change)} &nbsp; {fmtPct(stock.changePct)}
            </div>
          </div>
        </div>

        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="tab-strip">
              <button className={chartTab === 'minute' ? 'active' : ''} onClick={() => setChartTab('minute')}>分时</button>
              <button className={chartTab === 'kline' ? 'active' : ''} onClick={() => setChartTab('kline')}>K 线</button>
            </div>
            <div className="tab-strip">
              {['1d','5d','1m','3m','1y','5y'].map(p => (
                <button key={p} className={period === p ? 'active' : ''} onClick={() => setPeriod(p)}>
                  {{'1d':'今日','5d':'5日','1m':'1月','3m':'3月','1y':'1年','5y':'5年'}[p]}
                </button>
              ))}
            </div>
          </div>
          <div style={{ background: 'var(--bg-sunken)', borderRadius: 8, padding: 8 }}>
            {chartTab === 'minute'
              ? <AreaChart points={minutePoints} height={220} color={up ? 'var(--up)' : 'var(--down)'}/>
              : <Candlestick height={220}/>}
          </div>
        </div>

        {/* Key stats grid */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="section-title mb-3">盘口数据</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            {[
              { l: '今开', v: fmt(stock.price - stock.change * 0.3) },
              { l: '昨收', v: fmt(stock.price - stock.change) },
              { l: '最高', v: fmt(stock.price * 1.02) },
              { l: '最低', v: fmt(stock.price * 0.985) },
              { l: '成交量', v: stock.volume },
              { l: '成交额', v: (parseFloat(stock.volume) * stock.price / 10).toFixed(1) + '亿' },
              { l: '换手率', v: '2.85%' },
              { l: '振幅', v: '3.52%' },
            ].map(x => (
              <div key={x.l}>
                <div className="text-xs text-3" style={{marginBottom: 2}}>{x.l}</div>
                <div className="mono" style={{ fontSize: 13, fontWeight: 500 }}>{x.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Financials */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="section-title mb-3">估值与财务</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {[
              { l: '市盈率 TTM', v: stock.pe },
              { l: '市净率', v: stock.pb },
              { l: '总市值', v: stock.marketCap },
              { l: '每股收益', v: (stock.price / stock.pe).toFixed(2) },
              { l: '每股净资产', v: (stock.price / stock.pb).toFixed(2) },
              { l: '股息率', v: '2.15%' },
              { l: '毛利率', v: '58.4%' },
              { l: '净利率', v: '22.8%' },
              { l: 'ROE', v: '18.2%' },
            ].map(x => (
              <div key={x.l} style={{ padding: '10px 12px', background: 'var(--bg-sunken)', borderRadius: 8 }}>
                <div className="text-xs text-3" style={{marginBottom: 3}}>{x.l}</div>
                <div className="mono" style={{ fontSize: 14, fontWeight: 600 }}>{x.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 5档行情 */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="section-title mb-3">五档盘口</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              {[5,4,3,2,1].map(n => (
                <div key={n} className="flex justify-between mono text-sm" style={{padding: '3px 0', color: 'var(--down)'}}>
                  <span className="text-3">卖{n}</span>
                  <span>{fmt(stock.price + 0.1 * n)}</span>
                  <span className="text-2">{Math.floor(Math.random() * 500 + 100)}</span>
                </div>
              ))}
            </div>
            <div>
              {[1,2,3,4,5].map(n => (
                <div key={n} className="flex justify-between mono text-sm" style={{padding: '3px 0', color: 'var(--up)'}}>
                  <span className="text-3">买{n}</span>
                  <span>{fmt(stock.price - 0.1 * n)}</span>
                  <span className="text-2">{Math.floor(Math.random() * 500 + 100)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: '20px 24px' }}>
          <div className="section-title mb-3">相关资讯</div>
          <NewsFeed compact/>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { StockDrawer });
