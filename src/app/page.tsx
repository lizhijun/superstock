import Link from 'next/link';
import type { Metadata } from 'next';
import { ThemeToggle } from '@/components/theme-toggle';
import { Spark } from '@/components/charts';
import { fmt, fmtChange, fmtPct, fmtBigNumber, upDn } from '@/lib/fmt';
import {
  getCollections,
  getIndices,
  getNews,
  getStocks,
  getTrendingCollections,
} from '@/lib/data/queries';
import { SITE_URL } from '@/lib/seo';
import styles from './home.module.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Terminal · A股 / 美股研究型看板 · 自选合集 · 社媒情绪聚合',
  description:
    'Terminal 股票看板:A 股与美股实时行情、自选合集、全市场浏览、板块热力图、北向资金、个股社媒情绪(X / Reddit)聚合,以及热门合集排行榜。中式红涨绿跌、OKLCH 色彩、Light / Dark 双主题。研究分析场景优化。',
  keywords: [
    '股票看板',
    '股票dashboard',
    'A股行情',
    '美股行情',
    '股票合集',
    '自选股',
    '板块热力图',
    '北向资金',
    '主力资金',
    '个股社媒',
    'X Reddit 情绪',
    'KOL 观点',
    '红涨绿跌',
    'Next.js Supabase 股票',
    'Terminal 看板',
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Terminal · 股票看板',
    title: 'Terminal · A股 / 美股研究型看板',
    description:
      '一站式 A 股 / 美股研究型看板:自选合集、板块热力图、资金流向、个股社媒聚合与合集排行榜。',
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terminal · A股 / 美股研究型看板',
    description:
      '一站式 A 股 / 美股研究型看板:自选合集、板块热力图、资金流向、个股社媒聚合与合集排行榜。',
  },
};

const NAV_CARDS = [
  { href: '/dashboard', icon: '📊', title: '股票看板', desc: 'A股 / 美股 / 中美对比 · 自选合集 · 热力图 · 资金 · 新闻' },
  { href: '/market', icon: '🔍', title: '全市场浏览', desc: '全文搜索 · 行业筛选 · 自定义列 · 滑出详情' },
  { href: '/stock/NVDA', icon: '🧠', title: '个股详情', desc: '情绪仪表盘 · X / Reddit 聚合 · KOL 动向' },
  { href: '/collection/c1', icon: '🤖', title: '合集详情', desc: 'Spotify 歌单式 · 业绩卡 · 走势 · AI 洞察' },
  { href: '/trending', icon: '🔥', title: '热门合集榜', desc: 'Top 3 featured · 热度 / YTD / 近 7 日排序' },
  { href: '/design-tokens', icon: '🎨', title: '设计系统', desc: 'OKLCH tokens · 6 色合集 · 9 级字号 · 双主题' },
];

const FAQS = [
  {
    q: 'Terminal 看板是什么?',
    a: 'Terminal 是一个研究型股票看板,覆盖 A 股和美股两大市场,支持自选合集管理、全市场筛选浏览、个股基本面与技术面分析、板块热力图、北向/主力资金流向、新闻聚合,以及从 X(推特)、Reddit 等社媒平台聚合的实时讨论与 KOL 观点。',
  },
  {
    q: '为什么用红涨绿跌?',
    a: '这是中国大陆金融市场的视觉约定,与欧美市场的绿涨红跌相反。Terminal 面向 A 股研究场景,所以严格遵守红涨绿跌,避免用户在不同看板间切换时产生认知负担。',
  },
  {
    q: '股票合集(Collections)怎么用?',
    a: '合集类似 Spotify 的歌单 — 用户可以创建主题性的股票组合,例如"AI 核心资产"、"新能源车链"、"高股息组合"。合集页展示组合收益、PE 中位数、Sharpe 比率、走势 vs 基准、行业分布,以及 AI 生成的洞察与催化剂。',
  },
  {
    q: '社媒情绪数据来自哪里?',
    a: '个股详情页会聚合 X(Twitter)、Reddit 多个 subreddit(r/wallstreetbets、r/investing、r/SecurityAnalysis、r/teslainvestorsclub 等)、以及国内雪球、StockTwits 的讨论。情绪仪表盘综合看多 / 看空 / 中性比例生成一个 0-10 的情绪分,并跟踪讨论量趋势。',
  },
  {
    q: '数据实时吗?',
    a: 'Terminal 使用 Supabase Postgres 作为后端,股票、指数、新闻等公开数据通过 RLS 策略 anon 可读。示例数据集覆盖 60+ 只 A 股/美股真实标的,数字为合理的模拟数据(非实盘报价)。',
  },
  {
    q: '技术栈是什么?',
    a: 'Next.js 16(App Router + React Server Components) + Supabase(Postgres + RLS + Auth)+ Tailwind CSS 4 + next/font 加载 Inter / JetBrains Mono。设计系统基于 OKLCH 色彩空间,兼容 Light / Dark 双主题。',
  },
];

function jsonLd(data: Record<string, unknown>) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}

export default async function HomePage() {
  const [aStocks, usStocks, aIndices, usIndices, collections, trending, news] = await Promise.all([
    getStocks('A'),
    getStocks('US'),
    getIndices('A'),
    getIndices('US'),
    getCollections(),
    getTrendingCollections(),
    getNews(6),
  ]);

  const allStocks = [...aStocks, ...usStocks];
  const totalStocks = allStocks.length;
  const gainers = [...allStocks].sort((a, b) => b.change_pct - a.change_pct).slice(0, 5);
  const losers = [...allStocks].sort((a, b) => a.change_pct - b.change_pct).slice(0, 5);
  const indices = [...aIndices, ...usIndices].slice(0, 4);
  const topTrending = trending.slice(0, 4);
  const featuredCollections = collections.slice(0, 6);

  const siteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Terminal · 股票看板',
    alternateName: 'Terminal Stock Dashboard',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    url: SITE_URL,
    description:
      '研究型股票看板 · A 股 / 美股 · 自选合集 · 板块热力图 · 资金流向 · 个股社媒情绪聚合 · 合集排行榜。',
    inLanguage: 'zh-CN',
    audience: { '@type': 'Audience', audienceType: '个人投资者 / 研究分析师' },
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'CNY' },
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Terminal',
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.ico`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(orgLd)} />

      <div className={styles.home}>
        <div className={styles.themeBtn}>
          <ThemeToggle />
        </div>

        <header className={styles.hero}>
          <div className={styles.eyebrow}>
            <span className={styles.mark}>T</span>
            <span>Terminal · Stock Research Dashboard · A 股 / 美股</span>
          </div>
          <h1 className={styles.title}>
            一站式 <span className={styles.accent}>A 股 / 美股</span>
            <br />
            研究型股票看板
          </h1>
          <p className={styles.desc}>
            自选合集管理 · 全市场浏览 · 板块热力图 · 北向资金 · 个股 X / Reddit 社媒情绪聚合 · 机构 KOL 动向 ·
            合集排行榜。中式红涨绿跌 · OKLCH 色彩 · Light / Dark 双主题 · 专为研究分析场景打磨。
          </p>
          <div className={styles.ctas}>
            <Link href="/dashboard" className={styles.ctaPrimary}>
              打开看板 →
            </Link>
            <Link href="/market" className={styles.ctaSecondary}>
              浏览全市场
            </Link>
            <Link href="/trending" className={styles.ctaSecondary}>
              热门合集榜
            </Link>
          </div>
          <dl className={styles.stats}>
            <div>
              <dt>A 股 + 美股</dt>
              <dd>
                <span className={styles.mv}>{totalStocks || '—'}</span> 只
              </dd>
            </div>
            <div>
              <dt>精选合集</dt>
              <dd>
                <span className={styles.mv}>{collections.length || '—'}</span> 个
              </dd>
            </div>
            <div>
              <dt>热门排行</dt>
              <dd>
                <span className={styles.mv}>{trending.length || '—'}</span> 个
              </dd>
            </div>
            <div>
              <dt>市场资讯</dt>
              <dd>
                <span className={styles.mv}>{news.length}</span> 条
              </dd>
            </div>
          </dl>
        </header>

        {indices.length > 0 && (
          <section className={styles.section} aria-labelledby="indices-heading">
            <div className={styles.sectionHead}>
              <h2 id="indices-heading">大盘指数</h2>
              <Link href="/dashboard" className={styles.seeAll}>
                看板查看全部 →
              </Link>
            </div>
            <div className={styles.indicesGrid}>
              {indices.map((idx) => {
                const up = idx.change_pct >= 0;
                return (
                  <article key={idx.code} className={styles.indexCard}>
                    <div className={styles.indexName}>{idx.name}</div>
                    <div className={`${styles.indexPrice} ${up ? 'up' : 'down'}`}>{fmt(idx.price)}</div>
                    <div className={`${styles.indexChange} ${up ? 'up' : 'down'}`}>
                      {fmtChange(idx.change)} · {fmtPct(idx.change_pct)}
                    </div>
                    <div className={styles.indexSpark}>
                      <Spark
                        points={idx.points}
                        color={up ? 'var(--up)' : 'var(--down)'}
                        width={260}
                        height={40}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {(gainers.length > 0 || losers.length > 0) && (
          <section className={styles.section} aria-labelledby="movers-heading">
            <div className={styles.sectionHead}>
              <h2 id="movers-heading">今日涨跌榜</h2>
              <Link href="/market" className={styles.seeAll}>
                全市场浏览 →
              </Link>
            </div>
            <div className={styles.moversGrid}>
              <div className={styles.moverCol}>
                <h3 className={`${styles.moverHead} up`}>涨幅榜</h3>
                <ul className={styles.moverList}>
                  {gainers.map((s, i) => (
                    <li key={s.code}>
                      <Link href={`/stock/${encodeURIComponent(s.code)}`} className={styles.moverRow}>
                        <span className={styles.moverRank}>{String(i + 1).padStart(2, '0')}</span>
                        <span className={styles.moverName}>
                          <span>{s.name}</span>
                          <span className={styles.moverCode}>
                            {s.code} · {s.sector}
                          </span>
                        </span>
                        <span className="mono up">{fmtPct(s.change_pct)}</span>
                        <span className="mono text-3">{fmt(s.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.moverCol}>
                <h3 className={`${styles.moverHead} down`}>跌幅榜</h3>
                <ul className={styles.moverList}>
                  {losers.map((s, i) => (
                    <li key={s.code}>
                      <Link href={`/stock/${encodeURIComponent(s.code)}`} className={styles.moverRow}>
                        <span className={styles.moverRank}>{String(i + 1).padStart(2, '0')}</span>
                        <span className={styles.moverName}>
                          <span>{s.name}</span>
                          <span className={styles.moverCode}>
                            {s.code} · {s.sector}
                          </span>
                        </span>
                        <span className="mono down">{fmtPct(s.change_pct)}</span>
                        <span className="mono text-3">{fmt(s.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {topTrending.length > 0 && (
          <section className={styles.section} aria-labelledby="trending-heading">
            <div className={styles.sectionHead}>
              <h2 id="trending-heading">热门合集 · 排行榜</h2>
              <Link href="/trending" className={styles.seeAll}>
                完整榜单 →
              </Link>
            </div>
            <div className={styles.trendingGrid}>
              {topTrending.map((c, i) => {
                const up = c.change_7d >= 0;
                return (
                  <Link
                    key={c.id}
                    href={`/collection/${c.id}`}
                    className={styles.trendingCard}
                    style={{
                      background: `linear-gradient(135deg, var(--col-${c.color}-bg) 0%, transparent 80%)`,
                      borderColor: `var(--col-${c.color})`,
                    }}
                  >
                    <div className={styles.trendingRank}>#{i + 1}</div>
                    {c.hot && <span className={styles.trendingHot}>🔥 HOT</span>}
                    <div
                      className={styles.trendingEmoji}
                      style={{ background: `var(--col-${c.color})` }}
                    >
                      {c.emoji}
                    </div>
                    <div className={styles.trendingName}>{c.name}</div>
                    <div className={styles.trendingDesc}>{c.description}</div>
                    <div className={styles.trendingStats}>
                      <span>
                        7D <strong className={up ? 'up' : 'down'}>{fmtPct(c.change_7d)}</strong>
                      </span>
                      <span>
                        YTD{' '}
                        <strong className={c.ytd >= 0 ? 'up' : 'down'}>{fmtPct(c.ytd)}</strong>
                      </span>
                      <span>
                        订阅 <strong>{fmtBigNumber(c.subscribers)}</strong>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {featuredCollections.length > 0 && (
          <section className={styles.section} aria-labelledby="collections-heading">
            <div className={styles.sectionHead}>
              <h2 id="collections-heading">精选合集</h2>
              <Link href="/dashboard" className={styles.seeAll}>
                看板查看 →
              </Link>
            </div>
            <div className={styles.collectionsGrid}>
              {featuredCollections.map((c) => (
                <Link key={c.id} href={`/collection/${c.id}`} className={styles.collectionCard}>
                  <div
                    className={styles.collectionEmoji}
                    style={{ background: `var(--col-${c.color})` }}
                  >
                    {c.emoji}
                  </div>
                  <div className={styles.collectionInfo}>
                    <div className={styles.collectionName}>{c.name}</div>
                    <div className={styles.collectionMeta}>
                      {c.count} 只 · {c.description}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {news.length > 0 && (
          <section className={styles.section} aria-labelledby="news-heading">
            <div className={styles.sectionHead}>
              <h2 id="news-heading">市场快讯</h2>
              <Link href="/dashboard" className={styles.seeAll}>
                更多 →
              </Link>
            </div>
            <ul className={styles.newsList}>
              {news.map((n) => (
                <li key={n.id} className={styles.newsItem}>
                  <span className={styles.newsTime}>{n.time_label}</span>
                  <span className={`${styles.newsTag} ${n.hot ? styles.newsHot : ''}`}>{n.tag}</span>
                  <span className={styles.newsTitle}>{n.title}</span>
                  <span className={styles.newsSource}>{n.source}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={styles.section} aria-labelledby="nav-heading">
          <div className={styles.sectionHead}>
            <h2 id="nav-heading">全部功能</h2>
          </div>
          <div className={styles.navGrid}>
            {NAV_CARDS.map((c) => (
              <Link key={c.href} href={c.href} className={styles.navCard}>
                <div className={styles.navIcon}>{c.icon}</div>
                <div>
                  <div className={styles.navTitle}>{c.title}</div>
                  <div className={styles.navDesc}>{c.desc}</div>
                </div>
                <div className={styles.navArrow}>→</div>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="faq-heading">
          <div className={styles.sectionHead}>
            <h2 id="faq-heading">常见问题 · FAQ</h2>
            <span className={styles.seeAll}>为 AI 答案引擎优化</span>
          </div>
          <dl className={styles.faqList}>
            {FAQS.map((f) => (
              <div key={f.q} className={styles.faqItem}>
                <dt className={styles.faqQ}>{f.q}</dt>
                <dd className={styles.faqA}>{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className={styles.footer}>
          <span>🎯 研究型看板 · 中式红涨绿跌 · OKLCH 色彩系统 · Next.js + Supabase</span>
          <span>
            <Link href="/dashboard" className={styles.footerLink}>
              立即进入看板 →
            </Link>
          </span>
        </footer>
      </div>
    </>
  );
}
