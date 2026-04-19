# Terminal · 股票看板 (Next.js + Supabase)

A research-grade stock dashboard covering A-shares and US equities, with watchlist collections, market browser, per-stock detail with X/Reddit social aggregation, collection detail, and trending rankings.

Built on:
- **Next.js 16** — App Router, RSC, React 19, Turbopack
- **Supabase** — Postgres + RLS + `@supabase/ssr` cookie-bound auth
- **Tailwind CSS 4** alongside design-system CSS (OKLCH tokens, Inter + JetBrains Mono)

## Setup

1. **Install**

   ```sh
   npm install
   ```

2. **Create a Supabase project** at [supabase.com](https://supabase.com). Copy the URL and anon key into `.env.local`:

   ```sh
   cp .env.local.example .env.local
   # edit and fill in the two NEXT_PUBLIC_SUPABASE_* values
   ```

3. **Apply schema & seed.** In the Supabase SQL Editor, run in order:

   1. `supabase/migrations/001_schema.sql` — tables, indexes, RLS policies
   2. `supabase/seed.sql` — reference data (stocks, indices, sectors, collections, news, social, KOLs, trending)

   If you update the seed source (`legacy/data/*.js`), regenerate with `node scripts/generate-seed.mjs`.

4. **Run**

   ```sh
   npm run dev
   # open http://localhost:3000
   ```

## Routes

| Path | Description |
| --- | --- |
| `/` | Landing — links to all 6 designs |
| `/dashboard` | Main dashboard (A / US / cross markets, collections, heatmap, rankings, capital flow, news, drawer) |
| `/market` | Full-market browser with collapsible filters + slide-in detail drawer |
| `/stock/[code]` | Per-stock detail — social sentiment, X / Reddit feed, KOL opinions, news |
| `/collection/[id]` | Collection detail — Spotify-playlist style with performance, trend, insights, holdings |
| `/trending` | Trending collections ranking (Top 3 featured + leaderboard + categories) |
| `/design-tokens` | Full design token reference |

## Project structure

```
src/
├── app/                          # App Router
│   ├── layout.tsx                # Fonts, theme bootstrap
│   ├── globals.css               # Tailwind + design tokens
│   ├── page.tsx                  # Landing
│   ├── home.module.css
│   ├── dashboard/page.tsx
│   ├── market/page.tsx
│   ├── stock/[code]/page.tsx
│   ├── collection/[id]/page.tsx
│   ├── trending/page.tsx
│   └── design-tokens/page.tsx    # + tokens.module.css
├── components/                   # TSX components (both server + client)
│   ├── icon.tsx                  # Inline SVG icon library
│   ├── charts.tsx                # Spark, AreaChart, Candlestick
│   ├── theme-toggle.tsx
│   ├── topbar.tsx                # Topbar + MiniTopbar
│   ├── sidebar.tsx               # Collections sidebar (dashboard)
│   ├── stock-table.tsx           # Sortable table w/ stars
│   ├── widgets.tsx               # IndexRow, Heatmap, Ranking, CapitalFlow, NewsFeed
│   ├── stock-drawer.tsx          # Slide-in stock detail
│   ├── social.tsx                # SocialSentiment, SocialFeed, KOL opinions
│   ├── dashboard-shell.tsx       # Main dashboard client component
│   ├── stock-detail-shell.tsx
│   ├── collection-detail-shell.tsx
│   ├── market-browser-shell.tsx
│   └── trending-shell.tsx
├── lib/
│   ├── fmt.ts                    # Number formatters
│   ├── supabase/
│   │   ├── types.ts              # Shared row types
│   │   ├── server.ts             # Server client (cookie-bound)
│   │   └── client.ts             # Browser client
│   └── data/
│       └── queries.ts            # All Supabase reads (typed)
├── styles/                       # Design-system CSS (ported from legacy prototype)
│   ├── app.css                   # Tokens + dashboard chrome
│   ├── detail.css                # Stock detail page
│   ├── collection.css            # Collection detail page
│   ├── trending.css              # Trending ranking
│   └── market-browser.css        # Market browser
└── proxy.ts                      # Next 16 proxy middleware (Supabase session refresh)

supabase/
├── migrations/001_schema.sql     # Full schema + RLS
└── seed.sql                      # Auto-generated reference data

scripts/
└── generate-seed.mjs             # Regenerate seed.sql from legacy/data/*.js

legacy/                           # Original HTML/JSX prototype (reference-only)
```

## Data model

- **Public tables** (readable by anon): `stocks`, `indices`, `sectors`, `news`, `capital_flow`, `social_sentiment`, `tweets`, `reddit_posts`, `trending_topics`, `kol_opinions`, `mention_trends`, `trending_collections`, `trending_categories`
- **User-scoped with RLS**: `collections` (built-in vs user-owned), `collection_stocks`, `watchlist`
- **Auth**: Supabase Auth session refreshed on every request via `src/proxy.ts`

## Design system

- **Color convention** — 中式红涨绿跌 (red up, green down): `--up: oklch(0.60 0.20 28)`, `--down: oklch(0.56 0.14 155)`
- **Warm-neutral palette** — light mode `#fafaf7`, dark mode `#0f1013`, switched via `[data-theme="dark"]`
- **6 collection hues** in OKLCH (violet / teal / amber / rose / blue / yellow)
- **Type** — Inter (400–900) + JetBrains Mono (400–700) via `next/font`

Visit `/design-tokens` for the full interactive reference.

## Notes

- Without Supabase env configured, pages render with empty datasets (a warning logs once to console). The layout still works — useful for quick visual iteration before standing up the DB.
- The prototype is preserved under `legacy/` so you can diff the design source against the Next.js implementation.
- Auth flow (login / signup / profile) is not yet wired — all writes (`collections`, `watchlist`) currently require a signed-in user. Adding a `/login` route with Supabase Auth UI is the natural next step.
