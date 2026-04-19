import { notFound } from 'next/navigation';
import { StockDetailShell } from '@/components/stock-detail-shell';
import '@/styles/detail.css';
import {
  getKolOpinions,
  getMentionTrend,
  getNews,
  getRedditPosts,
  getSentiment,
  getStock,
  getStocks,
  getTrendingTopics,
  getTweets,
} from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export default async function StockPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code: raw } = await params;
  const code = decodeURIComponent(raw);
  const stock = await getStock(code);
  if (!stock) notFound();

  const [sentiment, tweets, reddit, topics, kols, trend, news, marketStocks] = await Promise.all([
    getSentiment(code),
    getTweets(code),
    getRedditPosts(code),
    getTrendingTopics(code),
    getKolOpinions(code),
    getMentionTrend(code),
    getNews(6),
    getStocks(stock.market),
  ]);

  const peers = marketStocks.filter((s) => s.sector === stock.sector && s.code !== code).slice(0, 5);

  return (
    <StockDetailShell
      stock={stock}
      sentiment={sentiment}
      tweets={tweets}
      reddit={reddit}
      topics={topics}
      kols={kols}
      trend={trend}
      news={news}
      peers={peers}
    />
  );
}
