'use client';

import { useMemo, useState } from 'react';
import { Topbar } from './topbar';
import { Sidebar, type SidebarKey } from './sidebar';
import { StockTable } from './stock-table';
import { IndexRow, Heatmap, Ranking, CapitalFlowCard, NewsFeed } from './widgets';
import { StockDrawer } from './stock-drawer';
import { Icon } from './icon';
import type {
  CapitalFlow,
  CollectionWithStocks,
  Market,
  NewsItem,
  Sector,
  Stock,
  StockIndex,
} from '@/lib/supabase/types';

export function DashboardShell({
  aStocks,
  usStocks,
  aIndices,
  usIndices,
  sectors,
  collections,
  news,
  flows,
}: {
  aStocks: Stock[];
  usStocks: Stock[];
  aIndices: StockIndex[];
  usIndices: StockIndex[];
  sectors: Sector[];
  collections: CollectionWithStocks[];
  news: NewsItem[];
  flows: CapitalFlow[];
}) {
  const [market, setMarket] = useState<Market | 'CROSS'>('A');
  const [activeCollection, setActiveCollection] = useState<SidebarKey>('all');
  const [stars, setStars] = useState<Set<string>>(
    new Set([...aStocks, ...usStocks].filter((s) => (s as Stock & { starred_default?: boolean }).starred_default).map((s) => s.code)),
  );
  const [drawerStock, setDrawerStock] = useState<Stock | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const allStocks = useMemo(() => [...aStocks, ...usStocks], [aStocks, usStocks]);

  const currentStocks = useMemo(() => {
    if (market === 'US') return usStocks;
    if (market === 'CROSS') return [...aStocks.slice(0, 6), ...usStocks.slice(0, 6)];
    return aStocks;
  }, [market, aStocks, usStocks]);

  const indices = market === 'US'
    ? usIndices
    : market === 'CROSS'
      ? [...aIndices.slice(0, 2), ...usIndices.slice(0, 2)]
      : aIndices;

  const filteredStocks = useMemo(() => {
    if (activeCollection === 'all') return currentStocks;
    if (activeCollection === 'watch') return currentStocks.filter((s) => stars.has(s.code));
    if (activeCollection === 'sectors' || activeCollection === 'ranking' || activeCollection === 'capital') {
      return currentStocks;
    }
    if (typeof activeCollection === 'string' && activeCollection.startsWith('stock:')) {
      return currentStocks;
    }
    const col = collections.find((c) => c.id === activeCollection);
    if (col) return currentStocks.filter((s) => col.stocks.includes(s.code));
    return currentStocks;
  }, [activeCollection, currentStocks, collections, stars]);

  const activeCol = typeof activeCollection === 'string'
    ? collections.find((c) => c.id === activeCollection)
    : undefined;

  const title = activeCollection === 'all'
    ? market === 'US' ? '美股全市场' : market === 'CROSS' ? '中美股对照' : 'A股全市场'
    : activeCollection === 'watch'
      ? '我的自选'
      : activeCollection === 'sectors'
        ? '板块热力图'
        : activeCollection === 'ranking'
          ? '涨跌幅排行'
          : activeCollection === 'capital'
            ? '资金流向'
            : activeCol?.name ?? '全部';

  const openStock = (s: Stock) => {
    setDrawerStock(s);
    setDrawerOpen(true);
  };

  const toggleStar = (code: string) => {
    setStars((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  };

  const recent = allStocks.filter((s) => stars.has(s.code)).slice(0, 4);

  return (
    <div className="app">
      <Topbar market={market} onMarketChange={setMarket} allStocks={allStocks} />

      <div className="main">
        <Sidebar
          activeCollection={activeCollection}
          onSelect={setActiveCollection}
          collections={collections}
          recent={recent}
          starredCount={stars.size}
        />

        <div className="content">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.4px' }}>
                {activeCol && <span style={{ marginRight: 10, fontSize: 22 }}>{activeCol.emoji}</span>}
                {title}
              </div>
              <div className="text-3 text-sm" style={{ marginTop: 4 }}>
                {activeCol
                  ? activeCol.description
                  : `实时追踪 ${filteredStocks.length} 只股票 · 数据延迟 <1s`}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="icon-btn" title="筛选">
                <Icon name="filter" size={16} />
              </button>
              <button className="icon-btn" title="添加">
                <Icon name="plus" size={16} />
              </button>
            </div>
          </div>

          <IndexRow indices={indices} />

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
              <StockTable
                stocks={filteredStocks}
                onRowClick={openStock}
                stars={stars}
                onToggleStar={toggleStar}
              />
            </div>
          </div>

          <div className="card mb-6">
            <div className="card-head">
              <div className="card-title">板块热力图</div>
              <div className="text-3 text-xs">今日 · 按涨跌幅着色 · 点击下钻</div>
            </div>
            <div className="card-body">
              <Heatmap sectors={sectors} />
            </div>
          </div>
        </div>

        <div className="sidebar-right">
          <div className="mb-6">
            <div className="section-head">
              <span className="section-title">涨幅榜</span>
              <span className="section-action">查看全部 →</span>
            </div>
            <Ranking stocks={currentStocks} type="up" />
          </div>
          <div className="mb-6">
            <div className="section-head">
              <span className="section-title">跌幅榜</span>
              <span className="section-action">查看全部 →</span>
            </div>
            <Ranking stocks={currentStocks} type="down" />
          </div>
          <div className="mb-6">
            <div className="section-head">
              <span className="section-title">资金流向</span>
            </div>
            <CapitalFlowCard flows={flows} />
          </div>
          <div className="mb-6">
            <div className="section-head">
              <span className="section-title">市场资讯</span>
              <span className="section-action">更多 →</span>
            </div>
            <NewsFeed items={news} />
          </div>
        </div>
      </div>

      <StockDrawer
        stock={drawerStock}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        news={news}
      />
    </div>
  );
}
