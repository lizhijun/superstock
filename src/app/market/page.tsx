import type { Metadata } from 'next';
import '@/styles/market-browser.css';
import { MarketBrowserShell } from '@/components/market-browser-shell';
import { SITE_URL } from '@/lib/seo';
import { getStocks } from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '全市场股票浏览 · 搜索 · 筛选 · 自定义列',
  description:
    '全市场 A 股 / 美股浏览:全文搜索、行业筛选、快速筛选(蓝筹/强势/超跌/低估值/高股息)、可自定义列。点击行滑出股票概况,支持打开详情、加入合集、关注。',
  alternates: { canonical: `${SITE_URL}/market` },
  openGraph: {
    title: '全市场股票浏览',
    description: '全文搜索、行业筛选、自定义列的全市场 A 股 / 美股浏览。',
    url: `${SITE_URL}/market`,
  },
};

export default async function MarketPage() {
  const [aStocks, usStocks] = await Promise.all([getStocks('A'), getStocks('US')]);
  return <MarketBrowserShell aStocks={aStocks} usStocks={usStocks} />;
}
