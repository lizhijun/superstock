import type { Metadata } from 'next';
import { DashboardShell } from '@/components/dashboard-shell';
import { SITE_URL } from '@/lib/seo';
import {
  getCapitalFlows,
  getCollections,
  getIndices,
  getNews,
  getSectors,
  getStocks,
} from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '股票看板 · A股 / 美股 / 中美对比',
  description:
    'A股与美股实时看板:自选合集侧栏、大盘指数、股票表格、板块热力图、涨跌排行、北向资金、主力资金流向、新闻资讯。点击任意股票打开右侧详情抽屉。',
  alternates: { canonical: `${SITE_URL}/dashboard` },
  openGraph: {
    title: '股票看板 · A股 / 美股 / 中美对比',
    description:
      'A股与美股实时看板:自选合集、板块热力图、北向/主力资金、涨跌排行、新闻资讯。',
    url: `${SITE_URL}/dashboard`,
  },
};

export default async function DashboardPage() {
  const [aStocks, usStocks, aIndices, usIndices, sectors, collections, news, flows] = await Promise.all([
    getStocks('A'),
    getStocks('US'),
    getIndices('A'),
    getIndices('US'),
    getSectors('A'),
    getCollections(),
    getNews(10),
    getCapitalFlows(),
  ]);

  return (
    <DashboardShell
      aStocks={aStocks}
      usStocks={usStocks}
      aIndices={aIndices}
      usIndices={usIndices}
      sectors={sectors}
      collections={collections}
      news={news}
      flows={flows}
    />
  );
}
