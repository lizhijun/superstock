import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';
import styles from './home.module.css';

const cards = [
  {
    href: '/dashboard',
    tag: '主看板 · Dashboard',
    icon: '📊',
    title: '股票看板',
    description:
      'A股 / 美股 / 中美对比三市场切换。自选合集侧栏、大盘指数、股票表格、板块热力图、涨跌排行、北向资金、主力资金、新闻流。',
    cta: '打开看板 →',
    featured: true,
  },
  {
    href: '/market',
    tag: 'Market Browser',
    icon: '🔍',
    title: '全市场股票浏览',
    description:
      '全文搜索 + 行业筛选 + 范围筛选。列可自定义显示/隐藏,点击滑出股票概况抽屉,支持打开详情 / 加入合集 / 关注。',
    cta: '浏览全市场 →',
  },
  {
    href: '/stock/NVDA',
    tag: 'Stock Detail · NVDA',
    icon: '🧠',
    title: '个股详情页',
    description:
      '情绪仪表盘、KOL 观点、X / Reddit 讨论聚合、话题标签、实时讨论流、机构大V动向(Druckenmiller / Tepper / Burry)。',
    cta: '查看 NVDA 详情 →',
  },
  {
    href: '/collection/c1',
    tag: 'Collection Detail',
    icon: '🤖',
    title: '合集详情页',
    description:
      'Spotify 歌单式 · 业绩卡(合集收益 / PE / Sharpe)、合集走势 vs 基准、AI 智能洞察、Playlist 风成分股、行业分布、相似合集。',
    cta: '查看 AI 核心资产 →',
  },
  {
    href: '/trending',
    tag: 'Trending',
    icon: '🔥',
    title: '热门合集排行榜',
    description:
      'Top 3 featured + 完整榜单 + 主题浏览 · 综合热度 / 年初至今 / 近 7 日 / 订阅数 / 最新发布排序。',
    cta: '浏览排行榜 →',
  },
  {
    href: '/design-tokens',
    tag: 'Design System',
    icon: '🎨',
    title: '设计系统 Tokens',
    description:
      '暖中性 8 阶背景、中式红涨绿跌、6 色 OKLCH 合集体系、Inter + JetBrains Mono 字号阶梯、4px 栅格、3 档圆角、3 档阴影。',
    cta: '查看设计系统 →',
  },
];

export default function HomePage() {
  return (
    <div className={styles.home}>
      <div style={{ position: 'fixed', top: 20, right: 24, zIndex: 100 }}>
        <ThemeToggle />
      </div>

      <div className={styles.hero}>
        <div className={styles.eyebrow}>
          <span className={styles.mark}>T</span>
          <span>Terminal · Next.js + Supabase Stock Dashboard</span>
        </div>
        <h1 className={styles.title}>
          一站式的 <span className={styles.accent}>A 股 / 美股</span>
          <br />
          研究型看板系统
        </h1>
        <p className={styles.desc}>
          覆盖自选合集管理、全市场浏览、个股深度分析、社媒情绪聚合和合集排行榜的完整研究工作流。中式红涨绿跌、Inter +
          JetBrains Mono、暖中性色调,专为研究分析场景打磨。后端基于 Supabase Postgres + RLS。
        </p>
        <div className={styles.meta}>
          <div>
            <span className={styles.mv}>6</span>核心页面
          </div>
          <div>
            <span className={styles.mv}>Supabase</span>Postgres · RLS
          </div>
          <div>
            <span className={styles.mv}>Next.js</span>App Router · RSC
          </div>
          <div>
            <span className={styles.mv}>OKLCH</span>色彩空间
          </div>
          <div>
            <span className={styles.mv}>Light / Dark</span>双主题
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className={`${styles.card} ${c.featured ? styles.featured : ''}`}
          >
            <div className={styles.tag}>{c.tag}</div>
            <div className={styles.cardIcon}>{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <div className={styles.arrow}>{c.cta}</div>
          </Link>
        ))}
      </div>

      <div className={styles.footer}>
        <span>🎯 研究型看板 · 中式红涨绿跌 · OKLCH 色彩系统</span>
        <span>
          数据延迟 &lt;1s ·{' '}
          <Link href="/dashboard" className={styles.footerLink}>
            立即进入 →
          </Link>
        </span>
      </div>
    </div>
  );
}
