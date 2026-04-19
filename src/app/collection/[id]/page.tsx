import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import '@/styles/detail.css';
import '@/styles/collection.css';
import { CollectionDetailShell } from '@/components/collection-detail-shell';
import { SITE_URL } from '@/lib/seo';
import { getCollection, getCollections, getStocks } from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const collection = await getCollection(id);
  if (!collection) return { title: '合集未找到' };
  const title = `${collection.emoji} ${collection.name} · 股票合集详情`;
  const desc = `${collection.name}(${collection.description ?? ''})· 包含 ${collection.count} 只标的 · 收益走势、业绩对比、AI 洞察、行业分布、相似合集推荐。`;
  const path = `/collection/${collection.id}`;
  return {
    title,
    description: desc,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: { title, description: desc, url: `${SITE_URL}${path}`, type: 'article' },
    twitter: { card: 'summary', title, description: desc },
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const collection = await getCollection(id);
  if (!collection) notFound();

  const [aStocks, usStocks, all] = await Promise.all([
    getStocks('A'),
    getStocks('US'),
    getCollections(),
  ]);
  const pool = [...aStocks, ...usStocks];
  const stocks = collection.stocks
    .map((code) => pool.find((s) => s.code === code))
    .filter(Boolean) as typeof pool;
  const similar = all.filter((c) => c.id !== collection.id).slice(0, 5);

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: '股票合集', item: `${SITE_URL}/trending` },
      {
        '@type': 'ListItem',
        position: 3,
        name: collection.name,
        item: `${SITE_URL}/collection/${collection.id}`,
      },
    ],
  };

  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: collection.name,
    description: collection.description ?? undefined,
    numberOfItems: stocks.length,
    itemListElement: stocks.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${s.name} (${s.code})`,
      url: `${SITE_URL}/stock/${encodeURIComponent(s.code)}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionLd).replace(/</g, '\\u003c'),
        }}
      />
      <CollectionDetailShell collection={collection} stocks={stocks} similar={similar} />
    </>
  );
}
