'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { MiniTopbar } from './topbar';
import { fmtBigNumber } from '@/lib/fmt';
import type { TrendingCategory, TrendingCollection } from '@/lib/supabase/types';

type SortKey = 'heat' | 'ytd' | 'change_7d' | 'subscribers' | 'new';

const SORTS: { id: SortKey; label: string }[] = [
  { id: 'heat', label: '🔥 综合热度' },
  { id: 'ytd', label: '📈 年初至今' },
  { id: 'change_7d', label: '⚡ 近 7 日' },
  { id: 'subscribers', label: '👥 订阅数' },
  { id: 'new', label: '✨ 最新发布' },
];

export function TrendingShell({
  collections,
  categories,
}: {
  collections: TrendingCollection[];
  categories: TrendingCategory[];
}) {
  const [sortKey, setSortKey] = useState<SortKey>('heat');
  const [cat, setCat] = useState('all');

  const sorted = useMemo(() => {
    const copy = [...collections];
    if (sortKey === 'heat') copy.sort((a, b) => b.heat - a.heat);
    else if (sortKey === 'ytd') copy.sort((a, b) => b.ytd - a.ytd);
    else if (sortKey === 'change_7d') copy.sort((a, b) => b.change_7d - a.change_7d);
    else if (sortKey === 'subscribers') copy.sort((a, b) => b.subscribers - a.subscribers);
    else copy.reverse();
    return copy;
  }, [collections, sortKey]);

  const featured = sorted.slice(0, 3);
  const list = sorted.slice(3);

  const totalSubs = collections.reduce((a, c) => a + c.subscribers, 0);
  const totalFollowers = collections.reduce((a, c) => a + c.followers, 0);

  return (
    <div className="trending-page">
      <MiniTopbar>
        <span className="market-tab active">热门合集排行榜</span>
      </MiniTopbar>

      <div className="trend-hero">
        <h1>🔥 热门合集排行榜</h1>
        <div className="sub">
          发现全站最热门的主题合集 · 跟投大V组合 · 看专业投资人怎么选股。
        </div>
        <div className="meta">
          <span>
            <strong>{collections.length}</strong> 个主题合集
          </span>
          <span>
            <strong>{fmtBigNumber(totalSubs)}</strong> 订阅
          </span>
          <span>
            <strong>{fmtBigNumber(totalFollowers)}</strong> 粉丝关注
          </span>
        </div>
      </div>

      <div className="cat-bar">
        {categories.map((c) => (
          <button
            key={c.id}
            className={`cat-chip ${cat === c.id ? 'active' : ''}`}
            onClick={() => setCat(c.id)}
          >
            {c.name}
            <span className="c">{c.count}</span>
          </button>
        ))}
      </div>

      <div className="sort-bar">
        <div className="sort-tabs">
          {SORTS.map((s) => (
            <button
              key={s.id}
              className={`sort-tab ${sortKey === s.id ? 'active' : ''}`}
              onClick={() => setSortKey(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="featured-grid">
        {featured.map((c, i) => {
          const up = c.change_7d >= 0;
          const trending = c.trend === 'up';
          return (
            <Link
              key={c.id}
              href={`/collection/${c.id}`}
              className="featured-card"
              style={{
                background: `linear-gradient(135deg, var(--col-${c.color}-bg) 0%, transparent 70%)`,
                borderColor: `var(--col-${c.color})`,
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              <div className="featured-rank">#{i + 1}</div>
              {c.hot && <div className="featured-badge">🔥 HOT</div>}
              <div className="featured-emoji" style={{ background: `var(--col-${c.color})`, color: 'white' }}>
                {c.emoji}
              </div>
              <div className="featured-name">{c.name}</div>
              <div className="featured-desc">{c.description}</div>
              <div className="featured-stats">
                <div>
                  <div className="text-3 text-xs">近 7 日</div>
                  <div className={`mono ${up ? 'up' : 'down'}`} style={{ fontWeight: 600 }}>
                    {c.change_7d >= 0 ? '+' : ''}
                    {c.change_7d.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className="text-3 text-xs">年初至今</div>
                  <div className={`mono ${c.ytd >= 0 ? 'up' : 'down'}`} style={{ fontWeight: 600 }}>
                    {c.ytd >= 0 ? '+' : ''}
                    {c.ytd.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className="text-3 text-xs">订阅</div>
                  <div className="mono" style={{ fontWeight: 600 }}>
                    {fmtBigNumber(c.subscribers)}
                    {trending && <span style={{ color: 'var(--up)', marginLeft: 6 }}>↑</span>}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="leaderboard-section">
        <div className="lb-head">完整榜单</div>
        <div className="leaderboard">
          {list.map((c, i) => (
            <Link
              key={c.id}
              href={`/collection/${c.id}`}
              className="lb-row"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="lb-rank">{i + 4}</div>
              <div className="lb-emoji" style={{ background: `var(--col-${c.color})`, color: 'white' }}>
                {c.emoji}
              </div>
              <div className="lb-name-info">
                <div className="lb-name-tags">
                  <span className="lb-name">{c.name}</span>
                  {c.verified && <span className="verify-badge">✓</span>}
                  {c.hot && <span className="lb-hot-tag">HOT</span>}
                </div>
                <div className="lb-desc">{c.description}</div>
              </div>
              <div className="lb-owner">
                <div className="lb-owner-av">{c.owner_name.slice(0, 2)}</div>
                <div className="lb-owner-info">
                  <div className="lb-owner-name">{c.owner_name}</div>
                  <div className="lb-owner-followers">{fmtBigNumber(c.followers)} 粉丝</div>
                </div>
              </div>
              <div className="lb-metric">
                <div className="text-3 text-xs">近 7 日</div>
                <div className={`mono ${c.change_7d >= 0 ? 'up' : 'down'}`}>
                  {c.change_7d >= 0 ? '+' : ''}
                  {c.change_7d.toFixed(1)}%
                </div>
              </div>
              <div className="lb-metric">
                <div className="text-3 text-xs">YTD</div>
                <div className={`mono ${c.ytd >= 0 ? 'up' : 'down'}`}>
                  {c.ytd >= 0 ? '+' : ''}
                  {c.ytd.toFixed(1)}%
                </div>
              </div>
              <div className="lb-heat">
                <div className="text-3 text-xs">热度</div>
                <div className="lb-heat-bar">
                  <div className="lb-heat-fill" style={{ width: `${c.heat}%`, background: 'var(--up)' }} />
                </div>
                <div className="lb-heat-val">{c.heat}</div>
              </div>
              <button className="lb-follow-btn">订阅</button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
