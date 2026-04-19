import { DashboardShell } from '@/components/dashboard-shell';
import {
  getCapitalFlows,
  getCollections,
  getIndices,
  getNews,
  getSectors,
  getStocks,
} from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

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
