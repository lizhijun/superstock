import { notFound } from 'next/navigation';
import '@/styles/detail.css';
import '@/styles/collection.css';
import { CollectionDetailShell } from '@/components/collection-detail-shell';
import { getCollection, getCollections, getStocks } from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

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
  const stocks = collection.stocks.map((code) => pool.find((s) => s.code === code)).filter(Boolean) as typeof pool;
  const similar = all.filter((c) => c.id !== collection.id).slice(0, 5);

  return <CollectionDetailShell collection={collection} stocks={stocks} similar={similar} />;
}
