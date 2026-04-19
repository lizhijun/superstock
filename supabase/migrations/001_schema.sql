-- ============================================================
-- Terminal · 股票看板 schema
-- ============================================================
--
-- Public reference tables (stocks, indices, sectors, news, social) are
-- readable by anon. User-scoped tables (collections, watchlist) use RLS.
-- ============================================================

create extension if not exists "uuid-ossp";

-- ---------- enums ----------

do $$ begin
  create type market_kind as enum ('A', 'US');
exception when duplicate_object then null; end $$;

do $$ begin
  create type sentiment_kind as enum ('bullish', 'bearish', 'neutral');
exception when duplicate_object then null; end $$;

do $$ begin
  create type capital_flow_kind as enum ('northbound', 'main');
exception when duplicate_object then null; end $$;

-- ---------- stocks ----------

create table if not exists stocks (
  code              text primary key,
  name              text not null,
  market            market_kind not null,
  exchange          text,
  sector            text not null,
  industry          text,
  price             numeric(14, 4) not null,
  change            numeric(14, 4) not null,
  change_pct        numeric(8, 4) not null,
  volume            text,
  turnover          numeric(18, 4),
  market_cap        numeric(18, 4),
  market_cap_label  text not null,
  pe                numeric(10, 2),
  pb                numeric(10, 4),
  roe               numeric(8, 2),
  dividend          numeric(8, 2),
  list_date         date,
  starred_default   boolean not null default false,
  updated_at        timestamptz not null default now()
);

create index if not exists stocks_market_idx on stocks(market);
create index if not exists stocks_sector_idx on stocks(sector);
create index if not exists stocks_name_trgm on stocks using gin (name gin_trgm_ops);
create extension if not exists pg_trgm;

-- ---------- indices ----------

create table if not exists indices (
  code        text primary key,
  name        text not null,
  market      market_kind not null,
  price       numeric(14, 4) not null,
  change      numeric(14, 4) not null,
  change_pct  numeric(8, 4) not null,
  volume      text,
  points      jsonb not null default '[]'::jsonb,
  sort_order  int not null default 0
);

-- ---------- sectors ----------

create table if not exists sectors (
  id                  bigserial primary key,
  name                text not null,
  market              market_kind not null,
  change_pct          numeric(8, 4) not null,
  count               int not null,
  market_cap_label    text not null,
  unique(name, market)
);

-- ---------- collections ----------

create table if not exists collections (
  id           text primary key,
  name         text not null,
  emoji        text not null,
  color        text not null,
  description  text,
  owner_id     uuid references auth.users(id) on delete cascade,
  is_builtin   boolean not null default false,
  created_at   timestamptz not null default now()
);

create table if not exists collection_stocks (
  collection_id  text not null references collections(id) on delete cascade,
  code           text not null references stocks(code) on delete cascade,
  position       int not null default 0,
  primary key (collection_id, code)
);

create index if not exists collection_stocks_code_idx on collection_stocks(code);

-- ---------- watchlist ----------

create table if not exists watchlist (
  user_id  uuid not null references auth.users(id) on delete cascade,
  code     text not null references stocks(code) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, code)
);

-- ---------- news ----------

create table if not exists news (
  id          bigserial primary key,
  time_label  text not null,
  tag         text not null,
  title       text not null,
  source      text not null,
  hot         boolean not null default false,
  created_at  timestamptz not null default now()
);

create index if not exists news_created_idx on news(created_at desc);

-- ---------- capital flow ----------

create table if not exists capital_flow (
  kind         capital_flow_kind primary key,
  total        numeric(12, 2) not null,
  buy          numeric(14, 2) not null,
  sell         numeric(14, 2) not null,
  top          jsonb not null default '[]'::jsonb,
  updated_at   timestamptz not null default now()
);

-- ---------- social ----------

create table if not exists social_sentiment (
  code              text primary key references stocks(code) on delete cascade,
  bullish           int not null,
  bearish           int not null,
  neutral           int not null,
  mentions          int not null,
  mention_change    numeric(8, 2) not null,
  trend_score       numeric(4, 2) not null
);

create table if not exists tweets (
  id         bigserial primary key,
  code       text not null references stocks(code) on delete cascade,
  author     text not null,
  handle     text not null,
  verified   boolean not null default false,
  time_label text not null,
  followers  text not null,
  text       text not null,
  likes      int not null default 0,
  replies    int not null default 0,
  retweets   int not null default 0,
  sentiment  sentiment_kind not null
);

create index if not exists tweets_code_idx on tweets(code);

create table if not exists reddit_posts (
  id         bigserial primary key,
  code       text not null references stocks(code) on delete cascade,
  subreddit  text not null,
  time_label text not null,
  author     text not null,
  title      text not null,
  upvotes    int not null default 0,
  comments   int not null default 0,
  flair      text not null,
  sentiment  sentiment_kind not null,
  preview    text not null
);

create index if not exists reddit_posts_code_idx on reddit_posts(code);

create table if not exists trending_topics (
  code   text not null references stocks(code) on delete cascade,
  topic  text not null,
  rank   int not null,
  primary key (code, topic)
);

create table if not exists kol_opinions (
  id        bigserial primary key,
  code      text not null references stocks(code) on delete cascade,
  name      text not null,
  firm      text not null,
  stance    sentiment_kind not null,
  position  text not null,
  date_label text not null
);

create table if not exists mention_trends (
  code    text primary key references stocks(code) on delete cascade,
  points  jsonb not null default '[]'::jsonb
);

-- ---------- trending collections ----------

create table if not exists trending_collections (
  id            text primary key,
  name          text not null,
  emoji         text not null,
  color         text not null,
  count         int not null,
  description   text not null,
  owner_handle  text not null,
  owner_name    text not null,
  followers     int not null,
  change_7d     numeric(8, 2) not null,
  ytd           numeric(8, 2) not null,
  subscribers   int not null,
  sub_change    int not null,
  trend         text not null check (trend in ('up', 'down')),
  verified      boolean not null default false,
  heat          int not null,
  hot           boolean not null default false
);

create table if not exists trending_categories (
  id     text primary key,
  name   text not null,
  count  int not null
);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table stocks enable row level security;
alter table indices enable row level security;
alter table sectors enable row level security;
alter table collections enable row level security;
alter table collection_stocks enable row level security;
alter table watchlist enable row level security;
alter table news enable row level security;
alter table capital_flow enable row level security;
alter table social_sentiment enable row level security;
alter table tweets enable row level security;
alter table reddit_posts enable row level security;
alter table trending_topics enable row level security;
alter table kol_opinions enable row level security;
alter table mention_trends enable row level security;
alter table trending_collections enable row level security;
alter table trending_categories enable row level security;

-- Public read for reference data.
do $$
declare t text;
begin
  foreach t in array array[
    'stocks', 'indices', 'sectors', 'news', 'capital_flow',
    'social_sentiment', 'tweets', 'reddit_posts',
    'trending_topics', 'kol_opinions', 'mention_trends',
    'trending_collections', 'trending_categories'
  ] loop
    execute format(
      'drop policy if exists "public read" on %I; create policy "public read" on %I for select using (true);',
      t, t
    );
  end loop;
end $$;

-- Collections: built-in visible to all; user's own collections are their own.
drop policy if exists "collections read" on collections;
create policy "collections read" on collections for select
  using (is_builtin or owner_id = auth.uid());

drop policy if exists "collections insert" on collections;
create policy "collections insert" on collections for insert
  with check (owner_id = auth.uid() and is_builtin = false);

drop policy if exists "collections update" on collections;
create policy "collections update" on collections for update
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());

drop policy if exists "collections delete" on collections;
create policy "collections delete" on collections for delete
  using (owner_id = auth.uid());

drop policy if exists "collection_stocks read" on collection_stocks;
create policy "collection_stocks read" on collection_stocks for select
  using (exists (
    select 1 from collections c
    where c.id = collection_stocks.collection_id
      and (c.is_builtin or c.owner_id = auth.uid())
  ));

drop policy if exists "collection_stocks write" on collection_stocks;
create policy "collection_stocks write" on collection_stocks for all
  using (exists (
    select 1 from collections c
    where c.id = collection_stocks.collection_id and c.owner_id = auth.uid()
  ))
  with check (exists (
    select 1 from collections c
    where c.id = collection_stocks.collection_id and c.owner_id = auth.uid()
  ));

drop policy if exists "watchlist own" on watchlist;
create policy "watchlist own" on watchlist for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
