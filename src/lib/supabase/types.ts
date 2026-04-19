export type Market = 'A' | 'US';

export interface Stock {
  code: string;
  name: string;
  market: Market;
  exchange: string | null;
  sector: string;
  industry: string | null;
  price: number;
  change: number;
  change_pct: number;
  volume: string | null;
  turnover: number | null;
  market_cap: number | null;
  market_cap_label: string;
  pe: number | null;
  pb: number | null;
  roe: number | null;
  dividend: number | null;
  list_date: string | null;
}

export interface StockIndex {
  code: string;
  name: string;
  market: Market;
  price: number;
  change: number;
  change_pct: number;
  volume: string | null;
  points: number[];
}

export interface Sector {
  name: string;
  market: Market;
  change_pct: number;
  count: number;
  market_cap_label: string;
}

export interface Collection {
  id: string;
  name: string;
  emoji: string;
  color: string;
  description: string | null;
  owner_id: string | null;
  is_builtin: boolean;
  created_at: string;
}

export interface CollectionStock {
  collection_id: string;
  code: string;
}

export interface CollectionWithStocks extends Collection {
  stocks: string[];
  count: number;
}

export interface NewsItem {
  id: number;
  time_label: string;
  tag: string;
  title: string;
  source: string;
  hot: boolean;
}

export interface CapitalFlowEntry {
  name: string;
  flow: number;
}

export interface CapitalFlow {
  kind: 'northbound' | 'main';
  total: number;
  buy: number;
  sell: number;
  top: CapitalFlowEntry[];
}

export interface Sentiment {
  code: string;
  bullish: number;
  bearish: number;
  neutral: number;
  mentions: number;
  mention_change: number;
  trend_score: number;
}

export interface Tweet {
  id: number;
  code: string;
  author: string;
  handle: string;
  verified: boolean;
  time_label: string;
  followers: string;
  text: string;
  likes: number;
  replies: number;
  retweets: number;
  sentiment: 'bullish' | 'bearish' | 'neutral';
}

export interface RedditPost {
  id: number;
  code: string;
  subreddit: string;
  time_label: string;
  author: string;
  title: string;
  upvotes: number;
  comments: number;
  flair: string;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  preview: string;
}

export interface TrendingTopic {
  code: string;
  topic: string;
  rank: number;
}

export interface KolOpinion {
  code: string;
  name: string;
  firm: string;
  stance: 'bullish' | 'bearish';
  position: string;
  date_label: string;
}

export interface MentionTrendPoint {
  code: string;
  points: number[];
}

export interface TrendingCollection {
  id: string;
  name: string;
  emoji: string;
  color: string;
  count: number;
  description: string;
  owner_handle: string;
  owner_name: string;
  followers: number;
  change_7d: number;
  ytd: number;
  subscribers: number;
  sub_change: number;
  trend: 'up' | 'down';
  verified: boolean;
  heat: number;
  hot: boolean;
}

export interface TrendingCategory {
  id: string;
  name: string;
  count: number;
}
