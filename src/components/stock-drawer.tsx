'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AreaChart, Candlestick } from './charts';
import { Icon } from './icon';
import { fmt, fmtChange, fmtPct } from '@/lib/fmt';
import type { NewsItem, Stock } from '@/lib/supabase/types';
import { NewsFeed } from './widgets';

export function StockDrawer({
  stock,
  open,
  onClose,
  news,
}: {
  stock: Stock | null;
  open: boolean;
  onClose: () => void;
  news: NewsItem[];
}) {
  const [chartTab, setChartTab] = useState<'minute' | 'kline'>('minute');
  const [period, setPeriod] = useState('1d');

  const minutePoints = useMemo(() => {
    if (!stock) return [];
    let p = stock.price - stock.change;
    return Array.from({ length: 60 }, () => {
      p = p + (Math.random() - 0.48) * (stock.price * 0.004);
      return p;
    });
  }, [stock?.code, stock?.price, stock?.change]);

  if (!stock) {
    return (
      <>
        <div className={`drawer-overlay ${open ? 'open' : ''}`} onClick={onClose} />
        <div className={`drawer ${open ? 'open' : ''}`} />
      </>
    );
  }

  const up = stock.change_pct >= 0;

  return (
    <>
      <div className={`drawer-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <div className={`drawer ${open ? 'open' : ''}`}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <button className="star-btn">
                <Icon name="star" size={18} />
              </button>
              <div>
                <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.3px' }}>
                  {stock.name}
                </div>
                <div className="text-3 text-xs mono" style={{ marginTop: 2 }}>
                  {stock.code} · {stock.sector}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/stock/${encodeURIComponent(stock.code)}`}
                className="icon-btn"
                title="打开详情页"
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Icon name="trend" size={16} />
              </Link>
              <button className="icon-btn" title="添加到合集">
                <Icon name="plus" size={16} />
              </button>
              <button className="icon-btn" onClick={onClose}>
                <Icon name="close" size={16} />
              </button>
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <div
              className={up ? 'up' : 'down'}
              style={{
                fontSize: 38,
                fontWeight: 600,
                fontFamily: 'var(--font-mono)',
                letterSpacing: '-1px',
              }}
            >
              {fmt(stock.price)}
            </div>
            <div
              className={up ? 'up' : 'down'}
              style={{ fontSize: 15, fontFamily: 'var(--font-mono)', fontWeight: 500 }}
            >
              {fmtChange(stock.change)} &nbsp; {fmtPct(stock.change_pct)}
            </div>
          </div>
        </div>

        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="tab-strip">
              <button
                className={chartTab === 'minute' ? 'active' : ''}
                onClick={() => setChartTab('minute')}
              >
                分时
              </button>
              <button
                className={chartTab === 'kline' ? 'active' : ''}
                onClick={() => setChartTab('kline')}
              >
                K 线
              </button>
            </div>
            <div className="tab-strip">
              {(['1d', '5d', '1m', '3m', '1y', '5y'] as const).map((p) => (
                <button key={p} className={period === p ? 'active' : ''} onClick={() => setPeriod(p)}>
                  {({ '1d': '今日', '5d': '5日', '1m': '1月', '3m': '3月', '1y': '1年', '5y': '5年' } as const)[p]}
                </button>
              ))}
            </div>
          </div>
          <div style={{ background: 'var(--bg-sunken)', borderRadius: 8, padding: 8 }}>
            {chartTab === 'minute' ? (
              <AreaChart points={minutePoints} height={220} color={up ? 'var(--up)' : 'var(--down)'} />
            ) : (
              <Candlestick height={220} seed={stock.price} />
            )}
          </div>
        </div>

        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="section-title mb-3">盘口数据</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            {[
              { l: '今开', v: fmt(stock.price - stock.change * 0.3) },
              { l: '昨收', v: fmt(stock.price - stock.change) },
              { l: '最高', v: fmt(stock.price * 1.02) },
              { l: '最低', v: fmt(stock.price * 0.985) },
              { l: '成交量', v: stock.volume ?? '—' },
              {
                l: '成交额',
                v:
                  stock.volume && Number.isFinite(parseFloat(stock.volume))
                    ? ((parseFloat(stock.volume) * stock.price) / 10).toFixed(1) + '亿'
                    : '—',
              },
              { l: '换手率', v: '2.85%' },
              { l: '振幅', v: '3.52%' },
            ].map((x) => (
              <div key={x.l}>
                <div className="text-xs text-3" style={{ marginBottom: 2 }}>
                  {x.l}
                </div>
                <div className="mono" style={{ fontSize: 13, fontWeight: 500 }}>
                  {x.v}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="section-title mb-3">估值与财务</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {[
              { l: '市盈率 TTM', v: stock.pe ?? '—' },
              { l: '市净率', v: stock.pb ?? '—' },
              { l: '总市值', v: stock.market_cap_label },
              {
                l: '每股收益',
                v: stock.pe ? (stock.price / stock.pe).toFixed(2) : '—',
              },
              {
                l: '每股净资产',
                v: stock.pb ? (stock.price / stock.pb).toFixed(2) : '—',
              },
              { l: '股息率', v: stock.dividend != null ? `${stock.dividend}%` : '—' },
              { l: '毛利率', v: '58.4%' },
              { l: '净利率', v: '22.8%' },
              { l: 'ROE', v: stock.roe != null ? `${stock.roe}%` : '—' },
            ].map((x) => (
              <div
                key={x.l}
                style={{ padding: '10px 12px', background: 'var(--bg-sunken)', borderRadius: 8 }}
              >
                <div className="text-xs text-3" style={{ marginBottom: 3 }}>
                  {x.l}
                </div>
                <div className="mono" style={{ fontSize: 14, fontWeight: 600 }}>
                  {x.v}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: '20px 24px' }}>
          <div className="section-title mb-3">相关资讯</div>
          <NewsFeed items={news} compact />
        </div>
      </div>
    </>
  );
}
