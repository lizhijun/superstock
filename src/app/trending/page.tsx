import type { Metadata } from 'next';
import '@/styles/trending.css';
import { TrendingShell } from '@/components/trending-shell';
import { SITE_URL } from '@/lib/seo';
import { getTrendingCategories, getTrendingCollections } from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '热门合集排行榜 · 主题合集热度 / YTD / 近 7 日',
  description:
    '全站热门股票合集排行榜:Top 3 featured + 完整榜单。按综合热度、年初至今、近 7 日收益、订阅数、最新发布排序。覆盖 AI 芯片、新能源车、AGI 信仰、高股息防御、量化 Alpha、Robotaxi 未来等主题。',
  alternates: { canonical: `${SITE_URL}/trending` },
  openGraph: {
    title: '热门合集排行榜',
    description: '按热度、YTD、近 7 日、订阅数排序的股票合集榜单。',
    url: `${SITE_URL}/trending`,
  },
};

export default async function TrendingPage() {
  const [collections, categories] = await Promise.all([
    getTrendingCollections(),
    getTrendingCategories(),
  ]);
  return <TrendingShell collections={collections} categories={categories} />;
}
