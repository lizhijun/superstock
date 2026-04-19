export const fmt = (n: number | string | null | undefined, decimals = 2): string => {
  if (typeof n !== 'number' || Number.isNaN(n)) return String(n ?? '—');
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

export const fmtPct = (n: number): string =>
  `${n >= 0 ? '+' : ''}${n.toFixed(2)}%`;

export const fmtChange = (n: number): string =>
  `${n >= 0 ? '+' : ''}${n.toFixed(2)}`;

export type UpDownFlat = 'up' | 'down' | 'flat';

export const upDn = (n: number): UpDownFlat =>
  n > 0 ? 'up' : n < 0 ? 'down' : 'flat';

export const fmtBigNumber = (n: number): string => {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
};
