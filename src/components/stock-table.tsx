'use client';

import { useMemo, useState } from 'react';
import { Icon } from './icon';
import { fmt, fmtChange, fmtPct, upDn } from '@/lib/fmt';
import type { Stock } from '@/lib/supabase/types';

type SortKey = keyof Pick<
  Stock,
  'name' | 'price' | 'change' | 'change_pct' | 'volume' | 'market_cap' | 'pe' | 'pb'
>;

export function StockTable({
  stocks,
  onRowClick,
  stars,
  onToggleStar,
}: {
  stocks: Stock[];
  onRowClick?: (s: Stock) => void;
  stars: Set<string>;
  onToggleStar: (code: string) => void;
}) {
  const [sortKey, setSortKey] = useState<SortKey>('change_pct');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const toggleSort = (k: SortKey) => {
    if (sortKey === k) setSortDir(sortDir === 'desc' ? 'asc' : 'desc');
    else {
      setSortKey(k);
      setSortDir('desc');
    }
  };

  const sorted = useMemo(() => {
    return [...stocks].sort((a, b) => {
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
  }, [stocks, sortKey, sortDir]);

  const Th = ({
    k,
    label,
    first,
  }: {
    k: SortKey;
    label: string;
    first?: boolean;
  }) => (
    <th onClick={() => toggleSort(k)} style={first ? { textAlign: 'left' } : undefined}>
      {label}
      {sortKey === k && <span className="sort-arr">{sortDir === 'desc' ? '↓' : '↑'}</span>}
    </th>
  );

  return (
    <table className="stock-table">
      <thead>
        <tr>
          <Th k="name" label="名称 / 代码" first />
          <Th k="price" label="最新价" />
          <Th k="change_pct" label="涨跌幅" />
          <Th k="change" label="涨跌额" />
          <Th k="volume" label="成交量" />
          <Th k="market_cap" label="市值" />
          <Th k="pe" label="市盈率" />
          <Th k="pb" label="市净率" />
        </tr>
      </thead>
      <tbody>
        {sorted.map((s) => {
          const up = s.change_pct >= 0;
          const starred = stars.has(s.code);
          return (
            <tr key={s.code} onClick={() => onRowClick?.(s)}>
              <td>
                <div className="stock-name-cell">
                  <div className="stock-tick" style={{ background: up ? 'var(--up)' : 'var(--down)' }} />
                  <button
                    className={`star-btn ${starred ? 'on' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleStar(s.code);
                    }}
                  >
                    <Icon name="star" size={14} style={{ fill: starred ? 'currentColor' : 'none' }} />
                  </button>
                  <div>
                    <div className="stock-name-text">{s.name}</div>
                    <div className="stock-code">
                      {s.code} · {s.sector}
                    </div>
                  </div>
                </div>
              </td>
              <td className={up ? 'up' : 'down'}>{fmt(s.price)}</td>
              <td>
                <span className={`pill ${upDn(s.change_pct)}-bg`}>{fmtPct(s.change_pct)}</span>
              </td>
              <td className={up ? 'up' : 'down'}>{fmtChange(s.change)}</td>
              <td className="text-2">{s.volume ?? '—'}</td>
              <td className="text-2">{s.market_cap_label}</td>
              <td className="text-2">{s.pe ?? '—'}</td>
              <td className="text-2">{s.pb ?? '—'}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
