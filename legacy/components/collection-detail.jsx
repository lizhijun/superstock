// Collection detail page

function CollectionDetail({ collection, onBack, onStockClick }) {
  const [sortKey, setSortKey] = React.useState('changePct');
  const [period, setPeriod] = React.useState('1m');

  const all = [...window.STOCK_DATA.aStocks, ...window.STOCK_DATA.usStocks];
  const stocks = collection.stocks.map(code => all.find(s => s.code === code)).filter(Boolean);

  // Aggregated perf
  const avgChange = stocks.length ? stocks.reduce((a,s) => a + s.changePct, 0) / stocks.length : 0;
  const upCount = stocks.filter(s => s.changePct > 0).length;
  const downCount = stocks.filter(s => s.changePct < 0).length;

  // Sector allocation
  const sectorMap = {};
  stocks.forEach(s => {
    sectorMap[s.sector] = (sectorMap[s.sector] || 0) + 1;
  });
  const sectorEntries = Object.entries(sectorMap).sort((a,b) => b[1] - a[1]);
  const sectorColors = ['oklch(0.60 0.18 300)', 'oklch(0.58 0.12 190)', 'oklch(0.70 0.15 75)', 'oklch(0.65 0.18 15)', 'oklch(0.60 0.15 240)', 'oklch(0.58 0.15 150)'];

  const sorted = [...stocks].sort((a,b) => b[sortKey] - a[sortKey]);

  // Composite trend (mock)
  const trendPoints = React.useMemo(() => {
    let p = 100;
    return Array.from({ length: 90 }, (_, i) => {
      p = p + (Math.random() - 0.45) * 1.2;
      return p;
    });
  }, [collection.id]);

  const colorVar = `var(--col-${collection.color})`;
  const colorBgVar = `var(--col-${collection.color}-bg)`;

  const insights = [
    { icon: '🔥', label: 'AI 智能洞察', body: `该合集今日跑赢沪深300 ${(avgChange - 0.32).toFixed(2)}%,主要驱动为${stocks[0]?.name}单日上涨${fmtPct(stocks[0]?.changePct || 0)},板块内 ${upCount}/${stocks.length} 只上涨。` },
    { icon: '⚠️', label: '风险提示', body: `合集整体 PE 中位数 ${(stocks.reduce((a,s) => a + s.pe, 0) / stocks.length).toFixed(1)} 倍,高于行业平均。${stocks.filter(s => s.pe > 40).length} 只标的估值处于历史高位。` },
    { icon: '📰', label: '近期催化', body: `${collection.name} 相关产业政策近期密集出台,产业链上游龙头受益明显。建议关注季报窗口期的业绩验证。` },
  ];

  return (
    <div style={{ '--col-accent-bg': colorBgVar }}>
      <div className="col-hero" style={{ '--col-accent-bg': colorBgVar, background: `linear-gradient(180deg, ${colorBgVar} 0%, transparent 80%)` }}>
        <div className="col-cover" style={{ background: colorVar, color: 'white' }}>
          {collection.emoji}
        </div>
        <div className="col-meta">
          <div className="col-type">我的合集 · PUBLIC</div>
          <div className="col-title">{collection.name}</div>
          <div className="col-desc">{collection.desc}。聚焦中长期主线标的,动态跟踪基本面与估值变化,支持回测与再平衡建议。</div>
          <div className="col-stats">
            <span className="col-owner">
              <span className="col-owner-avatar">U</span>
              <span>@me</span>
            </span>
            <span className="dot">·</span>
            <span><strong>{stocks.length}</strong> 只标的</span>
            <span className="dot">·</span>
            <span>约 2.5 小时听 · 52次刷新</span>
            <span className="dot">·</span>
            <span>创建于 2025-10-14</span>
          </div>
        </div>
      </div>

      <div className="col-toolbar">
        <button className="play-btn" title="开始监控">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
        <button className="action-btn"><Icon name="plus" size={14}/> 添加股票</button>
        <button className="action-btn"><Icon name="bell" size={14}/> 订阅提醒</button>
        <button className="action-btn">🔀 再平衡</button>
        <button className="action-btn">📊 回测</button>
        <button className="action-btn">🔗 分享</button>
        <div style={{ marginLeft: 'auto' }} className="tab-strip">
          <button className={period === '1d' ? 'active' : ''} onClick={() => setPeriod('1d')}>1日</button>
          <button className={period === '1w' ? 'active' : ''} onClick={() => setPeriod('1w')}>1周</button>
          <button className={period === '1m' ? 'active' : ''} onClick={() => setPeriod('1m')}>1月</button>
          <button className={period === '3m' ? 'active' : ''} onClick={() => setPeriod('3m')}>3月</button>
          <button className={period === '1y' ? 'active' : ''} onClick={() => setPeriod('1y')}>1年</button>
          <button className={period === 'all' ? 'active' : ''} onClick={() => setPeriod('all')}>全部</button>
        </div>
      </div>

      <div className="perf-summary">
        <div className="perf-cell">
          <div className="label">合集收益 · {period.toUpperCase()}</div>
          <div className={`value ${upDn(avgChange)}`}>{fmtPct(avgChange * 4.2)}</div>
          <div className="sub">vs 沪深300 {fmtPct(0.32 * 4.2)}</div>
        </div>
        <div className="perf-cell">
          <div className="label">今日平均</div>
          <div className={`value ${upDn(avgChange)}`}>{fmtPct(avgChange)}</div>
          <div className="sub">{upCount} 涨 · {downCount} 跌</div>
        </div>
        <div className="perf-cell">
          <div className="label">合集总市值</div>
          <div className="value">$2.85T</div>
          <div className="sub">加权平均</div>
        </div>
        <div className="perf-cell">
          <div className="label">平均 PE (TTM)</div>
          <div className="value">{(stocks.reduce((a,s) => a + s.pe, 0) / stocks.length).toFixed(1)}</div>
          <div className="sub">加权 32.5</div>
        </div>
        <div className="perf-cell">
          <div className="label">Sharpe 比率</div>
          <div className="value up">1.48</div>
          <div className="sub">最大回撤 -12.4%</div>
        </div>
      </div>

      <div className="col-chart-card">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>合集走势 vs 基准</div>
            <div className="text-3 text-xs" style={{marginTop:2}}>合集累计 · 沪深300 · 纳斯达克</div>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-2"><span style={{width:10,height:2,background:colorVar,display:'inline-block'}}/> {collection.name}</span>
            <span className="flex items-center gap-2 text-3"><span style={{width:10,height:2,background:'var(--text-3)',display:'inline-block'}}/> 沪深300</span>
          </div>
        </div>
        <AreaChart points={trendPoints} height={240} color={colorVar}/>
      </div>

      <div className="insight-grid">
        {insights.map((ins, i) => (
          <div key={i} className="insight-card">
            <div className="insight-head">
              <div className="insight-icon">{ins.icon}</div>
              <span className="insight-label">{ins.label}</span>
            </div>
            <div className="insight-body">{ins.body}</div>
          </div>
        ))}
      </div>

      <div className="section-label">
        成分股
        <span className="sub">按涨跌幅排序 · 点击查看详情 · 鼠标悬停播放分时线</span>
      </div>

      <div className="playlist-table">
        <div className="playlist-head">
          <div>#</div>
          <div>名称 / 代码</div>
          <div>分时走势</div>
          <div>最新价</div>
          <div>涨跌幅</div>
          <div>市值</div>
          <div>PE</div>
          <div></div>
        </div>
        {sorted.map((s, i) => {
          const up = s.changePct >= 0;
          const sparkPts = Array.from({length: 30}, () => s.price + (Math.random() - 0.5) * s.price * 0.02);
          return (
            <div key={s.code} className="playlist-row" onClick={() => onStockClick(s)}>
              <div className="playlist-index">
                <span className="num">{String(i+1).padStart(2,'0')}</span>
                <span className="play">▶</span>
              </div>
              <div className="playlist-stock">
                <div className="playlist-icon" style={{
                  background: up ? 'var(--up-bg)' : 'var(--down-bg)',
                  color: up ? 'var(--up)' : 'var(--down)',
                }}>
                  {s.code.slice(0, 3)}
                </div>
                <div className="playlist-name-info">
                  <div className="n">{s.name}</div>
                  <div className="c">{s.code} · {s.sector}</div>
                </div>
              </div>
              <div className="playlist-spark">
                <Spark points={sparkPts} color={up ? 'var(--up)' : 'var(--down)'} width={140} height={28} fill={false}/>
              </div>
              <div className={`p-num ${up ? 'up' : 'down'}`}>{fmt(s.price)}</div>
              <div className="p-pill"><span className={`pill ${up ? 'up-bg' : 'down-bg'}`}>{fmtPct(s.changePct)}</span></div>
              <div className="p-num text-2">{s.marketCap}</div>
              <div className="p-num text-2">{s.pe}</div>
              <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
                <button className={`star-btn ${s.star ? 'on' : ''}`} onClick={(e) => e.stopPropagation()}>
                  <Icon name="star" size={14} style={{ fill: s.star ? 'currentColor' : 'none' }}/>
                </button>
                <button className="icon-btn" style={{width:28,height:28}} onClick={(e) => e.stopPropagation()}>
                  <Icon name="more" size={14}/>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="allocation-card">
        <div className="section-title mb-3">行业分布</div>
        <div className="alloc-bar">
          {sectorEntries.map(([n, c], i) => (
            <div key={n} className="alloc-segment"
              style={{ background: sectorColors[i % sectorColors.length], flex: c }}/>
          ))}
        </div>
        <div className="alloc-legend">
          {sectorEntries.map(([n, c], i) => (
            <div key={n} className="alloc-legend-item">
              <span className="swatch" style={{ background: sectorColors[i % sectorColors.length] }}/>
              <span className="name">{n}</span>
              <span className="pct">{c} 只 · {(c / stocks.length * 100).toFixed(0)}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="section-label">
        合集动态
        <span className="sub">最近 7 天</span>
      </div>
      <div className="activity-list">
        {[
          { dot: 'var(--up)', title: `加入 ${stocks[0]?.name || '新标的'} 到合集`, sub: '基于 AI 推荐 · 关联度 92%', time: '2小时前' },
          { dot: 'var(--down)', title: `${collection.name} 今日跑输基准 0.85%`, sub: '主要拖累:电力设备板块', time: '今天' },
          { dot: 'var(--accent)', title: '再平衡建议:降低半导体权重至 30%', sub: 'AI 再平衡助手', time: '昨天' },
          { dot: 'var(--up)', title: `有 ${Math.floor(Math.random() * 50 + 12)} 人收藏了你的合集`, sub: '社区推荐', time: '2天前' },
          { dot: 'var(--text-4)', title: '季报提醒:5只标的将于下周披露财报', sub: '点击查看披露日历', time: '3天前' },
        ].map((a, i) => (
          <div key={i} className="activity-item">
            <div className="activity-dot" style={{ background: a.dot }}/>
            <div className="activity-main">
              <div className="activity-title">{a.title}</div>
              <div className="activity-sub">{a.sub}</div>
            </div>
            <div className="activity-time">{a.time}</div>
          </div>
        ))}
      </div>

      <div className="section-label">
        相似合集
        <span className="sub">基于持仓重合度与主题关联</span>
      </div>
      <div className="similar-grid">
        {window.STOCK_DATA.collections.filter(c => c.id !== collection.id).map(c => (
          <div key={c.id} className="similar-card" onClick={() => window.__setCollection?.(c.id)}>
            <div className="similar-cover" style={{ background: `var(--col-${c.color})`, color: 'white' }}>{c.emoji}</div>
            <div className="similar-title">{c.name}</div>
            <div className="similar-meta">{c.count} 只 · {c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { CollectionDetail });
