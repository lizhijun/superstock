'use client';

import { useState } from 'react';
import { Spark } from './charts';
import { fmt, fmtChange, fmtPct, upDn } from '@/lib/fmt';
import type {
  CapitalFlow,
  NewsItem,
  Sector,
  Stock,
  StockIndex,
} from '@/lib/supabase/types';

export function IndexRow({ indices }: { indices: StockIndex[] }) {
  return (
    <div className="index-row">
      {indices.map((idx) => {
        const up = idx.change_pct >= 0;
        return (
          <div key={idx.code} className="index-card">
            <div className="name">{idx.name}</div>
            <div className={`price ${up ? 'up' : 'down'}`}>{fmt(idx.price)}</div>
            <div className={`change ${up ? 'up' : 'down'}`}>
              {fmtChange(idx.change)} &nbsp; {fmtPct(idx.change_pct)}
            </div>
            <div className="spark">
              <Spark points={idx.points} color={up ? 'var(--up)' : 'var(--down)'} width={280} height={40} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Heatmap({
  sectors,
  onCellClick,
}: {
  sectors: Sector[];
  onCellClick?: (s: Sector) => void;
}) {
  const getColor = (pct: number) => {
    if (Math.abs(pct) < 0.3) return 'oklch(0.78 0.02 60)';
    const abs = Math.min(Math.abs(pct) / 4, 1);
    const base = pct >= 0 ? [0.65, 0.52, 28] : [0.65, 0.50, 155];
    const chromaBase = pct >= 0 ? [0.20, 0.24] : [0.14, 0.18];
    const l = base[0] + (base[1] - base[0]) * abs;
    const c = chromaBase[0] + (chromaBase[1] - chromaBase[0]) * abs;
    return `oklch(${l} ${c} ${base[2]})`;
  };
  return (
    <div className="heatmap">
      {sectors.map((s) => (
        <div
          key={s.name}
          className="heat-cell"
          style={{ background: getColor(s.change_pct) }}
          onClick={() => onCellClick?.(s)}
        >
          <div>
            <div className="h-name">{s.name}</div>
            <div className="h-count">
              {s.count} 只 · {s.market_cap_label}
            </div>
          </div>
          <div className="h-change">{fmtPct(s.change_pct)}</div>
        </div>
      ))}
    </div>
  );
}

export function Ranking({ stocks, type = 'up' }: { stocks: Stock[]; type?: 'up' | 'down' }) {
  const sorted = [...stocks]
    .sort((a, b) => (type === 'up' ? b.change_pct - a.change_pct : a.change_pct - b.change_pct))
    .slice(0, 7);
  return (
    <div className="rank-list">
      {sorted.map((s, i) => (
        <div key={s.code} className="rank-item">
          <div className={`rank-num ${i < 3 ? 'top' : ''}`}>{String(i + 1).padStart(2, '0')}</div>
          <div className="rank-info">
            <div className="n">{s.name}</div>
            <div className="c">{s.code}</div>
          </div>
          <div className="rank-right">
            <div className={`pill ${upDn(s.change_pct)}-bg`}>{fmtPct(s.change_pct)}</div>
            <div className="p text-3" style={{ marginTop: 3 }}>
              {fmt(s.price)}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CapitalFlowCard({ flows }: { flows: CapitalFlow[] }) {
  const [tab, setTab] = useState<'northbound' | 'main'>('northbound');
  const d = flows.find((f) => f.kind === tab);
  if (!d) return <div className="text-3 text-sm">暂无数据</div>;
  const inP = (d.buy / (d.buy + d.sell)) * 100;

  const topMax = Math.max(...d.top.map((t) => Math.abs(t.flow))) || 1;

  return (
    <div>
      <div className="tab-strip mb-3">
        <button className={tab === 'northbound' ? 'active' : ''} onClick={() => setTab('northbound')}>
          北向资金
        </button>
        <button className={tab === 'main' ? 'active' : ''} onClick={() => setTab('main')}>
          主力资金
        </button>
      </div>
      <div className="flow-hero">
        <span className={`big ${upDn(d.total)}`}>{fmtChange(d.total)}</span>
        <span className="text-3 text-sm">亿元 · 今日净流入</span>
      </div>
      <div className="flow-bar">
        <div className="in" style={{ width: `${inP}%` }} />
        <div className="out" style={{ width: `${100 - inP}%` }} />
      </div>
      <div className="flow-legend">
        <span>
          <span className="up">●</span> 流入 {fmt(d.buy, 1)}
        </span>
        <span>
          <span className="down">●</span> 流出 {fmt(d.sell, 1)}
        </span>
      </div>
      <div className="section-title mb-3">活跃个股</div>
      <div className="flow-top">
        {d.top.map((t) => {
          const p = (Math.abs(t.flow) / topMax) * 100;
          return (
            <div key={t.name}>
              <div className="flow-top-item">
                <span className="n">{t.name}</span>
                <span className={`v ${upDn(t.flow)}`}>{fmtChange(t.flow)}亿</span>
              </div>
              <div
                style={{
                  height: 3,
                  background: 'var(--bg-sunken)',
                  borderRadius: 2,
                  marginTop: 4,
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${p}%`,
                    background: t.flow >= 0 ? 'var(--up)' : 'var(--down)',
                    borderRadius: 2,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function NewsFeed({ items, compact = false }: { items: NewsItem[]; compact?: boolean }) {
  return (
    <div className="news-list">
      {items.slice(0, compact ? 5 : 8).map((n) => (
        <div key={n.id} className="news-item">
          <div className="news-meta">
            <span className="news-time">{n.time_label}</span>
            <span className={`news-tag ${n.hot ? 'hot' : ''}`}>{n.tag}</span>
            <span className="news-source">{n.source}</span>
          </div>
          <div className="news-title">{n.title}</div>
        </div>
      ))}
    </div>
  );
}
