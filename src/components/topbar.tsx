'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Icon } from './icon';
import { ThemeToggle } from './theme-toggle';
import { fmtPct, upDn } from '@/lib/fmt';
import type { Market, Stock } from '@/lib/supabase/types';

export function Topbar({
  market,
  onMarketChange,
  allStocks,
}: {
  market: Market | 'CROSS';
  onMarketChange: (m: Market | 'CROSS') => void;
  allStocks: Stock[];
}) {
  const [q, setQ] = useState('');
  const [focus, setFocus] = useState(false);
  const [clock, setClock] = useState('');
  const router = useRouter();

  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString('zh-CN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const results = useMemo(() => {
    if (!q) return [];
    const lower = q.toLowerCase();
    return allStocks
      .filter((s) => s.name.toLowerCase().includes(lower) || s.code.toLowerCase().includes(lower))
      .slice(0, 8);
  }, [q, allStocks]);

  return (
    <div className="topbar">
      <Link href="/" className="logo" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="logo-mark">T</div>
        <span>Terminal</span>
      </Link>

      <div className="market-tabs">
        <button className={`market-tab ${market === 'A' ? 'active' : ''}`} onClick={() => onMarketChange('A')}>
          A 股
        </button>
        <button className={`market-tab ${market === 'US' ? 'active' : ''}`} onClick={() => onMarketChange('US')}>
          美 股
        </button>
        <button className={`market-tab ${market === 'CROSS' ? 'active' : ''}`} onClick={() => onMarketChange('CROSS')}>
          中 美 对 比
        </button>
      </div>

      <div className="search" onClick={(e) => e.currentTarget.querySelector('input')?.focus()}>
        <Icon name="search" size={15} style={{ color: 'var(--text-3)' }} />
        <input
          placeholder="搜索股票代码、名称或拼音"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setTimeout(() => setFocus(false), 200)}
        />
        <span className="kbd">⌘K</span>
        {focus && q && results.length > 0 && (
          <div className="search-results">
            {results.map((s) => (
              <div
                key={s.code}
                className="search-result"
                onMouseDown={() => {
                  router.push(`/stock/${encodeURIComponent(s.code)}`);
                  setQ('');
                }}
              >
                <div className="sr-code">{s.code}</div>
                <div className="sr-name">{s.name}</div>
                <div className={`sr-price ${upDn(s.change_pct)}`}>{fmtPct(s.change_pct)}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="top-status">
        <div className="flex items-center gap-2">
          <div className="status-dot" />
          <span>{market === 'US' ? 'NYSE 开盘' : '沪深 交易中'}</span>
        </div>
        <span className="mono">{clock}</span>
      </div>

      <ThemeToggle />
      <button className="icon-btn" aria-label="Notifications">
        <Icon name="bell" size={16} />
      </button>
      <button className="icon-btn" aria-label="Settings">
        <Icon name="settings" size={16} />
      </button>
    </div>
  );
}

export function MiniTopbar({ children }: { children?: React.ReactNode }) {
  return (
    <div className="topbar">
      <Link href="/" className="logo" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="logo-mark">T</div>
        <span>Terminal</span>
      </Link>
      <Link href="/dashboard" className="market-tab" style={{ textDecoration: 'none', padding: '6px 14px' }}>
        看板
      </Link>
      {children}
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
        <ThemeToggle />
      </div>
    </div>
  );
}
