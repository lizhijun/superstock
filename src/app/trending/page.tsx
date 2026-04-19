import '@/styles/trending.css';
import { TrendingShell } from '@/components/trending-shell';
import { getTrendingCategories, getTrendingCollections } from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export default async function TrendingPage() {
  const [collections, categories] = await Promise.all([
    getTrendingCollections(),
    getTrendingCategories(),
  ]);
  return <TrendingShell collections={collections} categories={categories} />;
}
