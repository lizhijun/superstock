'use client';

import { Icon } from './icon';
import { fmtPct, upDn } from '@/lib/fmt';
import type { CollectionWithStocks, Stock } from '@/lib/supabase/types';

export type SidebarKey =
  | 'all'
  | 'watch'
  | 'sectors'
  | 'ranking'
  | 'capital'
  | string;

const NAV: { id: SidebarKey; label: string; icon: string }[] = [
  { id: 'all', label: '全部市场', icon: '🌐' },
  { id: 'watch', label: '我的自选', icon: '⭐' },
  { id: 'sectors', label: '板块热力图', icon: '🔥' },
  { id: 'ranking', label: '涨跌排行', icon: '📊' },
  { id: 'capital', label: '资金流向', icon: '💵' },
];

export function Sidebar({
  activeCollection,
  onSelect,
  collections,
  recent,
  starredCount,
}: {
  activeCollection: SidebarKey;
  onSelect: (key: SidebarKey) => void;
  collections: CollectionWithStocks[];
  recent: Stock[];
  starredCount: number;
}) {
  return (
    <div className="sidebar-left">
      <div className="sidebar-head">
        <span className="section-title">核心导航</span>
      </div>
      <div style={{ padding: '0 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV.map((item) => (
          <div
            key={item.id}
            className={`collection-item ${activeCollection === item.id ? 'active' : ''}`}
            onClick={() => onSelect(item.id)}
          >
            <div
              className="collection-cover"
              style={{ background: 'var(--bg-sunken)', fontSize: 16 }}
            >
              {item.icon}
            </div>
            <div className="collection-info">
              <div className="collection-name">{item.label}</div>
            </div>
            {item.id === 'watch' && starredCount > 0 && (
              <span className="text-xs text-3 mono">{starredCount}</span>
            )}
          </div>
        ))}
      </div>

      <div className="sidebar-head">
        <span className="section-title">我的合集</span>
        <button className="new-btn" title="新建合集">
          <Icon name="plus" size={14} />
        </button>
      </div>
      <div className="collection-list">
        {collections.map((c) => (
          <div
            key={c.id}
            className={`collection-item ${activeCollection === c.id ? 'active' : ''}`}
            onClick={() => onSelect(c.id)}
          >
            <div
              className="collection-cover"
              style={{ background: `var(--col-${c.color})`, color: 'white' }}
            >
              {c.emoji}
            </div>
            <div className="collection-info">
              <div className="collection-name">{c.name}</div>
              <div className="collection-meta">
                {c.count} 只 · {c.description}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="sidebar-head">
        <span className="section-title">最近查看</span>
      </div>
      <div className="collection-list">
        {recent.slice(0, 4).map((s) => (
          <div key={s.code} className="collection-item" onClick={() => onSelect(`stock:${s.code}`)}>
            <div
              className="collection-cover"
              style={{
                background: s.change_pct >= 0 ? 'var(--up-bg)' : 'var(--down-bg)',
                color: s.change_pct >= 0 ? 'var(--up)' : 'var(--down)',
                fontSize: 10,
                fontFamily: 'var(--font-mono)',
                fontWeight: 600,
              }}
            >
              {s.code.slice(0, 3)}
            </div>
            <div className="collection-info">
              <div className="collection-name">{s.name}</div>
              <div className="collection-meta mono">{s.code}</div>
            </div>
            <span className={`pill ${upDn(s.change_pct)}-bg`}>{fmtPct(s.change_pct)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
