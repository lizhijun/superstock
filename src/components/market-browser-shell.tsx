'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { MiniTopbar } from './topbar';
import { Icon } from './icon';
import { Spark } from './charts';
import { fmt, fmtPct, upDn } from '@/lib/fmt';
import type { Market, Stock } from '@/lib/supabase/types';

type SortKey =
  | 'price'
  | 'change_pct'
  | 'market_cap'
  | 'pe'
  | 'pb'
  | 'roe'
  | 'dividend'
  | 'turnover'
  | 'name';

type ColumnId = 'price' | 'change_pct' | 'market_cap' | 'turnover' | 'pe' | 'pb' | 'roe' | 'dividend' | 'industry';

const COLUMNS: { id: ColumnId; label: string; live?: boolean }[] = [
  { id: 'price', label: '最新价', live: true },
  { id: 'change_pct', label: '涨跌幅', live: true },
  { id: 'market_cap', label: '市值' },
  { id: 'industry', label: '行业' },
  { id: 'pe', label: 'PE' },
  { id: 'pb', label: 'PB' },
  { id: 'roe', label: 'ROE%' },
  { id: 'dividend', label: '股息率%' },
  { id: 'turnover', label: '成交额' },
];

const PRESETS: { id: string; label: string; cols: ColumnId[] }[] = [
  { id: 'basic', label: '基础', cols: ['market_cap', 'industry', 'pe'] },
  { id: 'quote', label: '行情', cols: ['price', 'change_pct', 'turnover', 'market_cap'] },
  { id: 'fundamental', label: '基本面', cols: ['pe', 'roe', 'dividend', 'market_cap', 'industry'] },
  { id: 'all', label: '全部', cols: COLUMNS.map((c) => c.id) },
];

const QUICK_FILTERS = [
  { id: 'all', label: '全部' },
  { id: 'stars', label: '仅关注' },
  { id: 'blue_chip', label: '蓝筹' },
  { id: 'gainers', label: '强势股' },
  { id: 'losers', label: '超跌股' },
  { id: 'value', label: '低估值' },
  { id: 'dividend', label: '高股息' },
];

export function MarketBrowserShell({
  aStocks,
  usStocks,
}: {
  aStocks: Stock[];
  usStocks: Stock[];
}) {
  const [market, setMarket] = useState<Market>('A');
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showColumnMenu, setShowColumnMenu] = useState(false);
  const [quickFilter, setQuickFilter] = useState('all');
  const [sectorFilter, setSectorFilter] = useState<string>('全部');
  const [sortKey, setSortKey] = useState<SortKey>('market_cap');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [pageSize, setPageSize] = useState(50);
  const [page, setPage] = useState(1);
  const [columns, setColumns] = useState<Set<ColumnId>>(new Set(PRESETS[0].cols));
  const [stars, setStars] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<Stock | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const source = market === 'A' ? aStocks : usStocks;
  const sectors = useMemo(() => {
    const unique = new Set<string>();
    source.forEach((s) => unique.add(s.sector));
    return ['全部', ...Array.from(unique)];
  }, [source]);

  const filtered = useMemo(() => {
    let list = source;
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (s) => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q) || (s.industry ?? '').toLowerCase().includes(q),
      );
    }
    if (sectorFilter !== '全部') list = list.filter((s) => s.sector === sectorFilter);
    if (quickFilter === 'stars') list = list.filter((s) => stars.has(s.code));
    if (quickFilter === 'blue_chip') list = list.filter((s) => (s.market_cap ?? 0) >= 3000);
    if (quickFilter === 'gainers') list = list.filter((s) => s.change_pct >= 3);
    if (quickFilter === 'losers') list = list.filter((s) => s.change_pct <= -2);
    if (quickFilter === 'value') list = list.filter((s) => (s.pe ?? 0) > 0 && (s.pe ?? 99) < 15);
    if (quickFilter === 'dividend') list = list.filter((s) => (s.dividend ?? 0) >= 3);
    return [...list].sort((a, b) => {
      const va = a[sortKey] as number | string | null;
      const vb = b[sortKey] as number | string | null;
      if (va == null && vb == null) return 0;
      if (va == null) return 1;
      if (vb == null) return -1;
      if (typeof va === 'string' && typeof vb === 'string') {
        return sortDir === 'desc' ? vb.localeCompare(va) : va.localeCompare(vb);
      }
      return sortDir === 'desc' ? Number(vb) - Number(va) : Number(va) - Number(vb);
    });
  }, [source, query, sectorFilter, quickFilter, stars, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = pageSize === 0 ? filtered : filtered.slice((page - 1) * pageSize, page * pageSize);

  const toggleColumn = (id: ColumnId) => {
    setColumns((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleStar = (code: string) => {
    setStars((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  };

  const openDetail = (s: Stock) => {
    setSelected(s);
    setDrawerOpen(true);
  };

  const activeFilterCount =
    (quickFilter !== 'all' ? 1 : 0) + (sectorFilter !== '全部' ? 1 : 0);

  const toggleSort = (k: SortKey) => {
    if (sortKey === k) setSortDir(sortDir === 'desc' ? 'asc' : 'desc');
    else {
      setSortKey(k);
      setSortDir('desc');
    }
  };

  return (
    <div className="app">
      <MiniTopbar>
        <span className="market-tab active">全市场股票</span>
      </MiniTopbar>

      <div className="mb-page">
        <div className="mb-shell">
          <div className="mb-main">
            <div className="mb-hero">
              <div>
                <div className="mb-hero-title">全市场股票 · {filtered.length.toLocaleString()} 只</div>
                <div className="mb-hero-sub">点击行查看概况 · 支持添加合集 / 关注</div>
              </div>
              <div className="mb-hero-tabs">
                <button className={`mb-hero-tab ${market === 'A' ? 'active' : ''}`} onClick={() => setMarket('A')}>
                  A 股
                </button>
                <button className={`mb-hero-tab ${market === 'US' ? 'active' : ''}`} onClick={() => setMarket('US')}>
                  美 股
                </button>
              </div>
            </div>

            <div className="mb-toolbar">
              <div className="mb-search">
                <Icon name="search" size={14} style={{ color: 'var(--text-3)' }} />
                <input
                  placeholder="搜索代码 / 名称 / 行业"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                />
              </div>
              <button
                className={`mb-toolbtn ${showFilters ? 'on' : ''}`}
                onClick={() => setShowFilters((v) => !v)}
              >
                <Icon name="filter" size={14} /> 筛选
                {activeFilterCount > 0 && <span className="mb-count">{activeFilterCount}</span>}
              </button>
              <div style={{ position: 'relative' }}>
                <button
                  className={`mb-toolbtn ${showColumnMenu ? 'on' : ''}`}
                  onClick={() => setShowColumnMenu((v) => !v)}
                >
                  📋 列 <span className="mb-count">{columns.size}</span>
                </button>
                {showColumnMenu && (
                  <div className="mb-column-menu">
                    <div className="mb-column-presets">
                      {PRESETS.map((p) => (
                        <button
                          key={p.id}
                          className="mb-column-preset"
                          onClick={() => setColumns(new Set(p.cols))}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                    <div style={{ marginTop: 10, borderTop: '1px solid var(--border-subtle)', paddingTop: 10 }}>
                      {COLUMNS.map((c) => (
                        <label key={c.id} className="mb-column-row">
                          <input
                            type="checkbox"
                            checked={columns.has(c.id)}
                            onChange={() => toggleColumn(c.id)}
                          />
                          <span>{c.label}</span>
                          {c.live && <span className="mb-live">实时</span>}
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {showFilters && (
              <div className="mb-filters">
                <div className="mb-filter-label">快速筛选</div>
                <div className="mb-chip-row">
                  {QUICK_FILTERS.map((q) => (
                    <button
                      key={q.id}
                      className={`mb-chip ${quickFilter === q.id ? 'active' : ''}`}
                      onClick={() => setQuickFilter(q.id)}
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
                <div className="mb-filter-label" style={{ marginTop: 14 }}>
                  行业分类
                </div>
                <div className="mb-chip-row">
                  {sectors.map((s) => (
                    <button
                      key={s}
                      className={`mb-chip ${sectorFilter === s ? 'active' : ''}`}
                      onClick={() => setSectorFilter(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-table-wrap">
              <table className="mb-table">
                <thead>
                  <tr>
                    <th style={{ width: 30 }} />
                    <th
                      style={{ textAlign: 'left', cursor: 'pointer' }}
                      onClick={() => toggleSort('name')}
                    >
                      名称 / 代码 {sortKey === 'name' && (sortDir === 'desc' ? '↓' : '↑')}
                    </th>
                    {COLUMNS.filter((c) => columns.has(c.id)).map((c) => (
                      <th
                        key={c.id}
                        onClick={() => c.id !== 'industry' && toggleSort(c.id as SortKey)}
                        style={{ cursor: c.id !== 'industry' ? 'pointer' : 'default' }}
                      >
                        {c.label}
                        {c.id !== 'industry' && sortKey === (c.id as SortKey) && (sortDir === 'desc' ? ' ↓' : ' ↑')}
                        {c.live && <span className="mb-live-dot" />}
                      </th>
                    ))}
                    <th style={{ width: 60 }} />
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map((s) => {
                    const up = s.change_pct >= 0;
                    const starred = stars.has(s.code);
                    return (
                      <tr
                        key={s.code}
                        className={selected?.code === s.code ? 'selected' : ''}
                        onClick={() => openDetail(s)}
                      >
                        <td>
                          <button
                            className={`star-btn ${starred ? 'on' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleStar(s.code);
                            }}
                          >
                            <Icon
                              name="star"
                              size={14}
                              style={{ fill: starred ? 'currentColor' : 'none' }}
                            />
                          </button>
                        </td>
                        <td>
                          <div className="mb-stock-cell">
                            <div className="mb-stock-name">{s.name}</div>
                            <div className="mb-stock-code mono">
                              {s.code} · {s.sector}
                            </div>
                          </div>
                        </td>
                        {columns.has('price') && <td className={up ? 'up' : 'down'}>{fmt(s.price)}</td>}
                        {columns.has('change_pct') && (
                          <td>
                            <span className={`pill ${upDn(s.change_pct)}-bg`}>{fmtPct(s.change_pct)}</span>
                          </td>
                        )}
                        {columns.has('market_cap') && <td className="text-2 mono">{s.market_cap_label}</td>}
                        {columns.has('industry') && <td className="text-2">{s.industry ?? '—'}</td>}
                        {columns.has('pe') && <td className="text-2 mono">{s.pe ?? '—'}</td>}
                        {columns.has('pb') && <td className="text-2 mono">{s.pb ?? '—'}</td>}
                        {columns.has('roe') && <td className="text-2 mono">{s.roe ?? '—'}</td>}
                        {columns.has('dividend') && <td className="text-2 mono">{s.dividend ?? '—'}</td>}
                        {columns.has('turnover') && (
                          <td className="text-2 mono">{s.turnover ? `${s.turnover}亿` : '—'}</td>
                        )}
                        <td onClick={(e) => e.stopPropagation()}>
                          <Link
                            href={`/stock/${encodeURIComponent(s.code)}`}
                            className="icon-btn"
                            style={{ display: 'inline-flex' }}
                            title="打开详情"
                          >
                            <Icon name="trend" size={14} />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <div className="mb-pager">
                <div>
                  共 {filtered.length} 条 · 第 {page} / {totalPages} 页
                </div>
                <div className="mb-pager-ctrl">
                  <select
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(Number(e.target.value));
                      setPage(1);
                    }}
                  >
                    <option value={20}>20 条/页</option>
                    <option value={50}>50 条/页</option>
                    <option value={100}>100 条/页</option>
                    <option value={0}>全部</option>
                  </select>
                  <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                    ← 上一页
                  </button>
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                  >
                    下一页 →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Detail drawer */}
          <div className={`mb-detail-overlay ${drawerOpen ? 'open' : ''}`} onClick={() => setDrawerOpen(false)} />
          <div className={`mb-detail ${drawerOpen ? 'open' : ''}`}>
            {selected && (
              <div className="mb-detail-inner">
                <div className="mb-detail-head">
                  <div>
                    <div className="mb-detail-title">{selected.name}</div>
                    <div className="text-3 text-xs mono">
                      {selected.code} · {selected.sector} · {selected.exchange ?? ''}
                    </div>
                  </div>
                  <button className="icon-btn" onClick={() => setDrawerOpen(false)}>
                    <Icon name="close" size={16} />
                  </button>
                </div>
                <div className="mb-detail-price">
                  <div className={`price ${selected.change_pct >= 0 ? 'up' : 'down'}`}>{fmt(selected.price)}</div>
                  <div className={selected.change_pct >= 0 ? 'up' : 'down'}>
                    {selected.change > 0 ? '+' : ''}
                    {selected.change.toFixed(2)} &nbsp; {fmtPct(selected.change_pct)}
                  </div>
                </div>
                <div className="mb-detail-spark">
                  <Spark
                    points={Array.from({ length: 30 }, () => selected.price + (Math.random() - 0.5) * selected.price * 0.02)}
                    color={selected.change_pct >= 0 ? 'var(--up)' : 'var(--down)'}
                    width={400}
                    height={70}
                  />
                </div>
                <div className="mb-detail-stats">
                  {[
                    { l: '市值', v: selected.market_cap_label },
                    { l: 'PE', v: selected.pe ?? '—' },
                    { l: 'PB', v: selected.pb ?? '—' },
                    { l: 'ROE', v: selected.roe != null ? `${selected.roe}%` : '—' },
                    { l: '股息率', v: selected.dividend != null ? `${selected.dividend}%` : '—' },
                    { l: '成交额', v: selected.turnover ? `${selected.turnover}亿` : '—' },
                  ].map((x) => (
                    <div key={x.l}>
                      <div className="mb-detail-label">{x.l}</div>
                      <div className="mb-detail-value mono">{x.v}</div>
                    </div>
                  ))}
                </div>
                <div className="mb-detail-actions">
                  <Link
                    href={`/stock/${encodeURIComponent(selected.code)}`}
                    className="action-btn primary"
                    style={{ textDecoration: 'none' }}
                  >
                    <Icon name="trend" size={14} /> 打开详情
                  </Link>
                  <button className="action-btn">
                    <Icon name="plus" size={14} /> 加入合集
                  </button>
                  <button
                    className={`action-btn ${stars.has(selected.code) ? 'on' : ''}`}
                    onClick={() => toggleStar(selected.code)}
                  >
                    <Icon name="star" size={14} style={{ fill: stars.has(selected.code) ? 'currentColor' : 'none' }} />{' '}
                    {stars.has(selected.code) ? '已关注' : '关注'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
