import 'server-only';

import { createClient, hasSupabaseConfig } from '@/lib/supabase/server';

let warned = false;
function warnOnce() {
  if (warned) return;
  warned = true;
  console.warn(
    '\n[supabase] NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY are not set.\n' +
      '           Pages will render empty until you configure .env.local and apply\n' +
      '           supabase/migrations/001_schema.sql + supabase/seed.sql.\n',
  );
}
import type {
  CapitalFlow,
  Collection,
  CollectionWithStocks,
  KolOpinion,
  Market,
  MentionTrendPoint,
  NewsItem,
  RedditPost,
  Sector,
  Sentiment,
  Stock,
  StockIndex,
  TrendingCategory,
  TrendingCollection,
  TrendingTopic,
  Tweet,
} from '@/lib/supabase/types';

function mapStock(row: Record<string, unknown>): Stock {
  return {
    code: row.code as string,
    name: row.name as string,
    market: row.market as Market,
    exchange: (row.exchange as string | null) ?? null,
    sector: row.sector as string,
    industry: (row.industry as string | null) ?? null,
    price: Number(row.price),
    change: Number(row.change),
    change_pct: Number(row.change_pct),
    volume: (row.volume as string | null) ?? null,
    turnover: row.turnover != null ? Number(row.turnover) : null,
    market_cap: row.market_cap != null ? Number(row.market_cap) : null,
    market_cap_label: row.market_cap_label as string,
    pe: row.pe != null ? Number(row.pe) : null,
    pb: row.pb != null ? Number(row.pb) : null,
    roe: row.roe != null ? Number(row.roe) : null,
    dividend: row.dividend != null ? Number(row.dividend) : null,
    list_date: (row.list_date as string | null) ?? null,
  };
}

export async function getStocks(market?: Market): Promise<Stock[]> {
  if (!hasSupabaseConfig()) {
    warnOnce();
    return [];
  }
  const supabase = await createClient();
  let q = supabase.from('stocks').select('*').order('market_cap', { ascending: false, nullsFirst: false });
  if (market) q = q.eq('market', market);
  const { data, error } = await q;
  if (error) {
    console.warn('[getStocks]', error.message);
    return [];
  }
  return (data ?? []).map(mapStock);
}

export async function getStock(code: string): Promise<Stock | null> {
  const supabase = await createClient();
  const { data } = await supabase.from('stocks').select('*').eq('code', code).maybeSingle();
  return data ? mapStock(data) : null;
}

export async function getIndices(market?: Market): Promise<StockIndex[]> {
  const supabase = await createClient();
  let q = supabase.from('indices').select('*').order('sort_order');
  if (market) q = q.eq('market', market);
  const { data, error } = await q;
  if (error) {
    console.warn('[getIndices]', error.message);
    return [];
  }
  return (data ?? []).map((row) => ({
    code: row.code,
    name: row.name,
    market: row.market,
    price: Number(row.price),
    change: Number(row.change),
    change_pct: Number(row.change_pct),
    volume: row.volume,
    points: Array.isArray(row.points) ? row.points.map(Number) : [],
  }));
}

export async function getSectors(market: Market = 'A'): Promise<Sector[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('sectors')
    .select('*')
    .eq('market', market)
    .order('change_pct', { ascending: false });
  if (error) return [];
  return (data ?? []).map((r) => ({
    name: r.name,
    market: r.market,
    change_pct: Number(r.change_pct),
    count: r.count,
    market_cap_label: r.market_cap_label,
  }));
}

export async function getCollections(): Promise<CollectionWithStocks[]> {
  const supabase = await createClient();
  const { data: collections, error } = await supabase
    .from('collections')
    .select('id,name,emoji,color,description,owner_id,is_builtin,created_at')
    .order('is_builtin', { ascending: false })
    .order('created_at', { ascending: true });
  if (error || !collections) return [];

  const { data: links } = await supabase
    .from('collection_stocks')
    .select('collection_id,code,position')
    .order('position');

  const byId = new Map<string, string[]>();
  for (const l of links ?? []) {
    const list = byId.get(l.collection_id) ?? [];
    list.push(l.code);
    byId.set(l.collection_id, list);
  }

  return collections.map((c) => {
    const stocks = byId.get(c.id) ?? [];
    return { ...(c as Collection), stocks, count: stocks.length };
  });
}

export async function getCollection(id: string): Promise<CollectionWithStocks | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('collections')
    .select('id,name,emoji,color,description,owner_id,is_builtin,created_at')
    .eq('id', id)
    .maybeSingle();
  if (!data) return null;

  const { data: links } = await supabase
    .from('collection_stocks')
    .select('code')
    .eq('collection_id', id)
    .order('position');

  const stocks = (links ?? []).map((l) => l.code);
  return { ...(data as Collection), stocks, count: stocks.length };
}

export async function getNews(limit = 10): Promise<NewsItem[]> {
  const supabase = await createClient();
  const { data } = await supabase.from('news').select('*').order('created_at', { ascending: false }).limit(limit);
  return (data ?? []) as NewsItem[];
}

export async function getCapitalFlows(): Promise<CapitalFlow[]> {
  const supabase = await createClient();
  const { data } = await supabase.from('capital_flow').select('*');
  return (data ?? []).map((r) => ({
    kind: r.kind,
    total: Number(r.total),
    buy: Number(r.buy),
    sell: Number(r.sell),
    top: Array.isArray(r.top) ? r.top : [],
  }));
}

export async function getSentiment(code: string): Promise<Sentiment | null> {
  const supabase = await createClient();
  const { data } = await supabase.from('social_sentiment').select('*').eq('code', code).maybeSingle();
  return data ? {
    code: data.code,
    bullish: data.bullish,
    bearish: data.bearish,
    neutral: data.neutral,
    mentions: data.mentions,
    mention_change: Number(data.mention_change),
    trend_score: Number(data.trend_score),
  } : null;
}

export async function getTweets(code: string): Promise<Tweet[]> {
  const supabase = await createClient();
  const { data } = await supabase.from('tweets').select('*').eq('code', code).order('id');
  return (data ?? []) as Tweet[];
}

export async function getRedditPosts(code: string): Promise<RedditPost[]> {
  const supabase = await createClient();
  const { data } = await supabase.from('reddit_posts').select('*').eq('code', code).order('id');
  return (data ?? []) as RedditPost[];
}

export async function getTrendingTopics(code: string): Promise<TrendingTopic[]> {
  const supabase = await createClient();
  const { data } = await supabase.from('trending_topics').select('*').eq('code', code).order('rank');
  return (data ?? []) as TrendingTopic[];
}

export async function getKolOpinions(code: string): Promise<KolOpinion[]> {
  const supabase = await createClient();
  const { data } = await supabase.from('kol_opinions').select('*').eq('code', code).order('id');
  return (data ?? []) as KolOpinion[];
}

export async function getMentionTrend(code: string): Promise<MentionTrendPoint | null> {
  const supabase = await createClient();
  const { data } = await supabase.from('mention_trends').select('*').eq('code', code).maybeSingle();
  return data ? { code: data.code, points: Array.isArray(data.points) ? data.points.map(Number) : [] } : null;
}

export async function getTrendingCollections(): Promise<TrendingCollection[]> {
  const supabase = await createClient();
  const { data } = await supabase.from('trending_collections').select('*').order('heat', { ascending: false });
  return (data ?? []).map((r) => ({
    ...r,
    change_7d: Number(r.change_7d),
    ytd: Number(r.ytd),
  })) as TrendingCollection[];
}

export async function getTrendingCategories(): Promise<TrendingCategory[]> {
  const supabase = await createClient();
  const { data } = await supabase.from('trending_categories').select('*').order('count', { ascending: false });
  return (data ?? []) as TrendingCategory[];
}
