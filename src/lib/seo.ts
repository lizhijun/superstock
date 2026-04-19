export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'https://stockboard-three.vercel.app');

export const SITE_NAME = 'Terminal · 股票看板';
export const SITE_DESCRIPTION_SHORT =
  '研究型 A 股 / 美股看板 · 自选合集 · 板块热力图 · 资金流向 · 社媒情绪聚合。';
export const SITE_DESCRIPTION =
  '一站式 A 股 / 美股研究型股票看板:自选合集管理、全市场搜索筛选、板块热力图、北向/主力资金流向、个股 X / Reddit 社媒情绪聚合、KOL 观点动向、合集热门排行榜。中式红涨绿跌、OKLCH 色彩系统、Light / Dark 双主题。';
