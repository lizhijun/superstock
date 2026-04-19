#!/usr/bin/env node
// Reads legacy/data/*.js (which attach globals to `window`) and emits
// supabase/seed.sql with INSERTs covering the full reference dataset.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const win = {};
globalThis.window = win;

const load = (p) => {
  const src = readFileSync(join(ROOT, p), 'utf8');
  new Function('window', src)(win);
};

load('legacy/data/stocks.js');
load('legacy/data/social.js');
load('legacy/data/trending.js');
load('legacy/data/market-universe.js');

const esc = (v) => {
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'number') return Number.isFinite(v) ? String(v) : 'null';
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  return `'${String(v).replace(/'/g, "''")}'`;
};
const arr = (a) => `'${JSON.stringify(a).replace(/'/g, "''")}'::jsonb`;

const lines = [];
const section = (label) => lines.push('', `-- ${label}`);

section('cleanup');
for (const t of [
  'collection_stocks', 'watchlist', 'collections',
  'mention_trends', 'kol_opinions', 'trending_topics',
  'reddit_posts', 'tweets', 'social_sentiment',
  'capital_flow', 'news', 'sectors', 'indices',
  'trending_categories', 'trending_collections', 'stocks',
]) lines.push(`truncate table ${t} cascade;`);

// ---------------- stocks: merge prototype stocks + market universe ----------------
section('stocks');
const stockMap = new Map();
const addStock = (market, raw, extra = {}) => {
  const code = raw.code;
  const prev = stockMap.get(code) || {};
  stockMap.set(code, {
    code,
    name: raw.name,
    market,
    exchange: raw.exchange ?? prev.exchange ?? null,
    sector: raw.sector,
    industry: raw.industry ?? prev.industry ?? null,
    price: raw.price,
    change: raw.change ?? (prev.change ?? 0),
    change_pct: raw.changePct,
    volume: raw.volume != null ? String(raw.volume) : prev.volume ?? null,
    turnover: raw.turnover ?? prev.turnover ?? null,
    market_cap: typeof raw.marketCap === 'number' ? raw.marketCap : prev.market_cap ?? null,
    market_cap_label: typeof raw.marketCap === 'string'
      ? raw.marketCap
      : prev.market_cap_label
        ?? (market === 'US' ? `$${raw.marketCap}B` : `${raw.marketCap}亿`),
    pe: raw.pe ?? null,
    pb: raw.pb ?? null,
    roe: raw.roe ?? prev.roe ?? null,
    dividend: raw.dividend ?? prev.dividend ?? null,
    list_date: raw.listDate ?? prev.list_date ?? null,
    starred_default: extra.star ?? prev.starred_default ?? false,
  });
};
for (const s of window.STOCK_DATA.aStocks) addStock('A', s, { star: !!s.star });
for (const s of window.STOCK_DATA.usStocks) addStock('US', s, { star: !!s.star });
for (const s of window.MARKET_UNIVERSE.aStocks) addStock('A', s);
for (const s of window.MARKET_UNIVERSE.usStocks) addStock('US', s);

for (const s of stockMap.values()) {
  lines.push(
    `insert into stocks (code,name,market,exchange,sector,industry,price,change,change_pct,volume,turnover,market_cap,market_cap_label,pe,pb,roe,dividend,list_date,starred_default) values (` +
    [s.code, s.name, s.market, s.exchange, s.sector, s.industry, s.price, s.change, s.change_pct, s.volume, s.turnover, s.market_cap, s.market_cap_label, s.pe, s.pb, s.roe, s.dividend, s.list_date, s.starred_default].map(esc).join(',') +
    `);`
  );
}

// ---------------- indices ----------------
section('indices');
const pushIdx = (market, list) => {
  list.forEach((i, n) =>
    lines.push(
      `insert into indices (code,name,market,price,change,change_pct,volume,points,sort_order) values (${esc(i.code)},${esc(i.name)},${esc(market)},${esc(i.price)},${esc(i.change)},${esc(i.changePct)},${esc(i.volume)},${arr(i.points)},${n});`
    )
  );
};
pushIdx('A', window.STOCK_DATA.aIndices);
pushIdx('US', window.STOCK_DATA.usIndices);

// ---------------- sectors ----------------
section('sectors');
for (const s of window.STOCK_DATA.aSectors) {
  lines.push(
    `insert into sectors (name,market,change_pct,count,market_cap_label) values (${esc(s.name)},'A',${esc(s.changePct)},${esc(s.count)},${esc(s.marketCap)});`
  );
}

// ---------------- built-in collections ----------------
section('collections');
for (const c of window.STOCK_DATA.collections) {
  lines.push(
    `insert into collections (id,name,emoji,color,description,is_builtin) values (${esc(c.id)},${esc(c.name)},${esc(c.emoji)},${esc(c.color)},${esc(c.desc)},true);`
  );
  c.stocks.forEach((code, i) => {
    if (stockMap.has(code)) {
      lines.push(
        `insert into collection_stocks (collection_id,code,position) values (${esc(c.id)},${esc(code)},${i});`
      );
    }
  });
}

// ---------------- news ----------------
section('news');
for (const n of window.STOCK_DATA.news) {
  lines.push(
    `insert into news (time_label,tag,title,source,hot) values (${esc(n.time)},${esc(n.tag)},${esc(n.title)},${esc(n.source)},${esc(!!n.hot)});`
  );
}

// ---------------- capital flow ----------------
section('capital_flow');
const flow = window.STOCK_DATA.capitalFlow;
for (const [kind, d] of [['northbound', flow.northbound], ['main', flow.main]]) {
  lines.push(
    `insert into capital_flow (kind,total,buy,sell,top) values (${esc(kind)},${esc(d.total)},${esc(d.buy ?? d.inflow)},${esc(d.sell ?? d.outflow)},${arr(d.top)});`
  );
}

// ---------------- social ----------------
section('social_sentiment');
for (const [code, s] of Object.entries(window.SOCIAL_DATA.sentiment)) {
  if (!stockMap.has(code)) continue;
  lines.push(
    `insert into social_sentiment (code,bullish,bearish,neutral,mentions,mention_change,trend_score) values (${esc(code)},${esc(s.bullish)},${esc(s.bearish)},${esc(s.neutral)},${esc(s.mentions)},${esc(s.mentionChange)},${esc(s.trendScore)});`
  );
}

section('tweets');
for (const [code, list] of Object.entries(window.SOCIAL_DATA.tweets)) {
  if (!stockMap.has(code)) continue;
  for (const t of list) {
    lines.push(
      `insert into tweets (code,author,handle,verified,time_label,followers,text,likes,replies,retweets,sentiment) values (${esc(code)},${esc(t.author)},${esc(t.handle)},${esc(!!t.verified)},${esc(t.time)},${esc(t.followers)},${esc(t.text)},${esc(t.likes)},${esc(t.replies)},${esc(t.retweets)},${esc(t.sentiment)});`
    );
  }
}

section('reddit_posts');
for (const [code, list] of Object.entries(window.SOCIAL_DATA.reddit)) {
  if (!stockMap.has(code)) continue;
  for (const p of list) {
    lines.push(
      `insert into reddit_posts (code,subreddit,time_label,author,title,upvotes,comments,flair,sentiment,preview) values (${esc(code)},${esc(p.subreddit)},${esc(p.time)},${esc(p.author)},${esc(p.title)},${esc(p.upvotes)},${esc(p.comments)},${esc(p.flair)},${esc(p.sentiment)},${esc(p.preview)});`
    );
  }
}

section('trending_topics');
for (const [code, topics] of Object.entries(window.SOCIAL_DATA.trendingTopics)) {
  if (!stockMap.has(code)) continue;
  topics.forEach((t, i) =>
    lines.push(
      `insert into trending_topics (code,topic,rank) values (${esc(code)},${esc(t)},${i});`
    )
  );
}

section('kol_opinions');
for (const [code, list] of Object.entries(window.SOCIAL_DATA.kolOpinions)) {
  if (!stockMap.has(code)) continue;
  for (const o of list) {
    lines.push(
      `insert into kol_opinions (code,name,firm,stance,position,date_label) values (${esc(code)},${esc(o.name)},${esc(o.firm)},${esc(o.stance)},${esc(o.position)},${esc(o.date)});`
    );
  }
}

section('mention_trends');
for (const [code, points] of Object.entries(window.SOCIAL_DATA.mentionTrend)) {
  if (!stockMap.has(code)) continue;
  lines.push(
    `insert into mention_trends (code,points) values (${esc(code)},${arr(points)});`
  );
}

// ---------------- trending collections ----------------
section('trending_collections');
for (const c of window.TRENDING_COLLECTIONS) {
  lines.push(
    `insert into trending_collections (id,name,emoji,color,count,description,owner_handle,owner_name,followers,change_7d,ytd,subscribers,sub_change,trend,verified,heat,hot) values (${esc(c.id)},${esc(c.name)},${esc(c.emoji)},${esc(c.color)},${esc(c.count)},${esc(c.desc)},${esc(c.owner)},${esc(c.ownerName)},${esc(c.followers)},${esc(c.change7d)},${esc(c.ytd)},${esc(c.subscribers)},${esc(c.subChange)},${esc(c.trend)},${esc(!!c.verified)},${esc(c.heat)},${esc(!!c.hot)});`
  );
}

section('trending_categories');
for (const c of window.TRENDING_CATEGORIES) {
  lines.push(
    `insert into trending_categories (id,name,count) values (${esc(c.id)},${esc(c.name)},${esc(c.count)});`
  );
}

mkdirSync(join(ROOT, 'supabase'), { recursive: true });
writeFileSync(
  join(ROOT, 'supabase/seed.sql'),
  '-- auto-generated by scripts/generate-seed.mjs — do not edit by hand\n' +
  lines.join('\n') + '\n'
);
console.log(`✓ wrote supabase/seed.sql (${lines.length} statements, ${stockMap.size} stocks)`);
