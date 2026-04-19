import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { StockDetailShell } from '@/components/stock-detail-shell';
import '@/styles/detail.css';
import { SITE_URL } from '@/lib/seo';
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code: raw } = await params;
  const code = decodeURIComponent(raw);
  const stock = await getStock(code);
  if (!stock) {
    return { title: `${code} · 未找到` };
  }
  const title = `${stock.name} (${stock.code}) · ${stock.sector} · 股票详情`;
  const desc = `${stock.name}(${stock.code},${stock.sector}/${stock.industry ?? stock.sector})最新价 ${stock.price},涨跌幅 ${stock.change_pct >= 0 ? '+' : ''}${stock.change_pct}%。PE ${stock.pe ?? '—'},PB ${stock.pb ?? '—'},市值 ${stock.market_cap_label}。聚合 X、Reddit 社媒讨论,KOL 观点,板块对比。`;
  const path = `/stock/${encodeURIComponent(stock.code)}`;
  return {
    title,
    description: desc,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: {
      title,
      description: desc,
      url: `${SITE_URL}${path}`,
      type: 'article',
    },
    twitter: { card: 'summary', title, description: desc },
  };
}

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

  const stockLd = {
    '@context': 'https://schema.org',
    '@type': 'FinancialProduct',
    name: `${stock.name} (${stock.code})`,
    identifier: stock.code,
    category: stock.sector,
    url: `${SITE_URL}/stock/${encodeURIComponent(stock.code)}`,
    description: `${stock.name} — ${stock.sector} / ${stock.industry ?? stock.sector},交易所 ${stock.exchange ?? ''}。`,
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: '股票看板', item: `${SITE_URL}/dashboard` },
      { '@type': 'ListItem', position: 3, name: stock.sector },
      {
        '@type': 'ListItem',
        position: 4,
        name: stock.name,
        item: `${SITE_URL}/stock/${encodeURIComponent(stock.code)}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(stockLd).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, '\\u003c'),
        }}
      />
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
    </>
  );
}
