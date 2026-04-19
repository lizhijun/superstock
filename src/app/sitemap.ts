import type { MetadataRoute } from 'next';
import { getCollections, getStocks, getTrendingCollections } from '@/lib/data/queries';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const base: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'hourly', priority: 1.0 },
    { url: `${SITE_URL}/dashboard`, lastModified: now, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${SITE_URL}/market`, lastModified: now, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${SITE_URL}/trending`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${SITE_URL}/design-tokens`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
  ];

  try {
    const [aStocks, usStocks, collections, trending] = await Promise.all([
      getStocks('A'),
      getStocks('US'),
      getCollections(),
      getTrendingCollections(),
    ]);

    for (const s of [...aStocks, ...usStocks]) {
      base.push({
        url: `${SITE_URL}/stock/${encodeURIComponent(s.code)}`,
        lastModified: now,
        changeFrequency: 'hourly',
        priority: 0.7,
      });
    }

    for (const c of collections) {
      base.push({
        url: `${SITE_URL}/collection/${c.id}`,
        lastModified: now,
        changeFrequency: 'daily',
        priority: 0.7,
      });
    }

    for (const c of trending) {
      base.push({
        url: `${SITE_URL}/collection/${c.id}`,
        lastModified: now,
        changeFrequency: 'daily',
        priority: 0.6,
      });
    }
  } catch {
    // Sitemap stays with static routes if Supabase is unreachable.
  }

  return base;
}
