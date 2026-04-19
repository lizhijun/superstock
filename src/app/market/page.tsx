import '@/styles/market-browser.css';
import { MarketBrowserShell } from '@/components/market-browser-shell';
import { getStocks } from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export default async function MarketPage() {
  const [aStocks, usStocks] = await Promise.all([getStocks('A'), getStocks('US')]);
  return <MarketBrowserShell aStocks={aStocks} usStocks={usStocks} />;
}
