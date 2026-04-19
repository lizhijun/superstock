import type { Metadata } from 'next';
import { MiniTopbar } from '@/components/topbar';
import { SITE_URL } from '@/lib/seo';
import styles from './tokens.module.css';

export const metadata: Metadata = {
  title: '设计系统 Tokens · OKLCH / Inter / 红涨绿跌',
  description:
    'Terminal 设计系统参考:暖中性 8 阶背景、中式红涨绿跌、6 色 OKLCH 合集体系、Inter + JetBrains Mono 字号阶梯、4px 栅格、3 档圆角、3 档阴影,以及 6 条设计原则。',
  alternates: { canonical: `${SITE_URL}/design-tokens` },
  openGraph: {
    title: '设计系统 Tokens',
    description:
      'OKLCH 色彩、Inter + JetBrains Mono、4px 栅格、中式红涨绿跌的完整参考。',
    url: `${SITE_URL}/design-tokens`,
  },
};

const bgSteps = [
  { name: '--bg', label: 'Background' },
  { name: '--bg-elev', label: 'Elevated' },
  { name: '--bg-sunken', label: 'Sunken' },
  { name: '--bg-hover', label: 'Hover' },
  { name: '--bg-active', label: 'Active' },
  { name: '--border-subtle', label: 'Border · subtle' },
  { name: '--border', label: 'Border' },
  { name: '--border-strong', label: 'Border · strong' },
];

const textSteps = [
  { name: '--text', label: 'Primary' },
  { name: '--text-2', label: 'Secondary' },
  { name: '--text-3', label: 'Tertiary' },
  { name: '--text-4', label: 'Quaternary' },
];

const semanticSteps = [
  { name: '--up', label: '涨 · Up (oklch 0.60 0.20 28)' },
  { name: '--up-bg', label: '涨 · Background' },
  { name: '--down', label: '跌 · Down (oklch 0.56 0.14 155)' },
  { name: '--down-bg', label: '跌 · Background' },
  { name: '--accent', label: 'Accent (oklch 0.55 0.15 250)' },
  { name: '--accent-bg', label: 'Accent · Background' },
];

const collectionColors = [
  { key: 'violet', label: 'Violet · 科技/AI' },
  { key: 'teal', label: 'Teal · 新能源' },
  { key: 'amber', label: 'Amber · 热点/催化' },
  { key: 'rose', label: 'Rose · 消费' },
  { key: 'blue', label: 'Blue · 中概/防御' },
  { key: 'yellow', label: 'Yellow · 高股息' },
];

const typeScale = [
  { px: 11, label: 'xs' },
  { px: 12, label: 'sm' },
  { px: 14, label: 'base' },
  { px: 16, label: 'md' },
  { px: 18, label: 'lg' },
  { px: 22, label: 'xl' },
  { px: 32, label: '2xl · hero' },
  { px: 44, label: '3xl' },
  { px: 64, label: '4xl · display' },
];

const radii = [
  { name: '--radius-sm', v: '6px', label: 'Small' },
  { name: '--radius', v: '10px', label: 'Default' },
  { name: '--radius-lg', v: '16px', label: 'Large' },
];

const shadows = [
  { name: '--shadow-sm', label: 'Small · resting' },
  { name: '--shadow', label: 'Default · cards' },
  { name: '--shadow-lg', label: 'Large · modals' },
];

export default function DesignTokensPage() {
  return (
    <div className={styles.page}>
      <MiniTopbar>
        <span className="market-tab active">设计系统 Tokens</span>
      </MiniTopbar>

      <div className={styles.hero}>
        <div className={styles.eyebrow}>DESIGN SYSTEM · TERMINAL</div>
        <h1>一套为研究型看板打磨的设计 Tokens</h1>
        <p>
          OKLCH 色彩系统、Inter + JetBrains Mono 字体、4px 栅格、3 档圆角、3 档阴影、中式红涨绿跌语义色 —
          所有值均为 CSS 变量,Light / Dark 双主题共享相同 tokens。
        </p>
        <div className={styles.meta}>
          <div>
            <span className={styles.mv}>OKLCH</span>色彩空间
          </div>
          <div>
            <span className={styles.mv}>6</span>合集配色
          </div>
          <div>
            <span className={styles.mv}>9</span>字号阶梯
          </div>
          <div>
            <span className={styles.mv}>4 px</span>栅格
          </div>
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.sectionTitle}>
          <span className={styles.num}>01</span>
          <div>
            <h2>基础色</h2>
            <p>暖中性 8 阶背景 + 4 阶文本。Light / Dark 通过 data-theme 切换。</p>
          </div>
        </div>
        <div className={styles.swatchGrid}>
          {bgSteps.map((t) => (
            <div key={t.name} className={styles.swatch}>
              <div
                className={styles.swatchChip}
                style={{ background: `var(${t.name})`, border: '1px solid var(--border)' }}
              />
              <div className={styles.swatchName}>{t.label}</div>
              <div className={styles.swatchToken}>{t.name}</div>
            </div>
          ))}
        </div>
        <div className={styles.swatchGrid} style={{ marginTop: 24 }}>
          {textSteps.map((t) => (
            <div key={t.name} className={styles.swatch}>
              <div className={styles.swatchChip} style={{ background: `var(${t.name})` }} />
              <div className={styles.swatchName}>{t.label}</div>
              <div className={styles.swatchToken}>{t.name}</div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionTitle}>
          <span className={styles.num}>02</span>
          <div>
            <h2>语义色 · 中式红涨绿跌</h2>
            <p>国内市场约定:红色上涨、绿色下跌。Accent 用于链接与活跃状态。</p>
          </div>
        </div>
        <div className={styles.swatchGrid}>
          {semanticSteps.map((t) => (
            <div key={t.name} className={styles.swatch}>
              <div
                className={styles.swatchChip}
                style={{ background: `var(${t.name})`, border: '1px solid var(--border)' }}
              />
              <div className={styles.swatchName}>{t.label}</div>
              <div className={styles.swatchToken}>{t.name}</div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionTitle}>
          <span className={styles.num}>03</span>
          <div>
            <h2>合集配色</h2>
            <p>6 色 OKLCH 统一体系 · 用于自定义股票合集的封面色。</p>
          </div>
        </div>
        <div className={styles.colorGrid}>
          {collectionColors.map((c) => (
            <div key={c.key} className={styles.colorCard}>
              <div
                className={styles.colorChip}
                style={{ background: `var(--col-${c.key})`, color: 'white' }}
              >
                Aa
              </div>
              <div>
                <div className={styles.colorName}>{c.label}</div>
                <div className={styles.colorTokens}>
                  --col-{c.key} · --col-{c.key}-bg
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionTitle}>
          <span className={styles.num}>04</span>
          <div>
            <h2>字体 · 字号阶梯</h2>
            <p>Inter 400–900 + JetBrains Mono 400–700 · 专用的数字等宽字体。</p>
          </div>
        </div>
        <div className={styles.typeList}>
          {typeScale.map((t) => (
            <div key={t.px} className={styles.typeRow}>
              <span className={styles.typeSize}>{t.px}px</span>
              <span className={styles.typeLabel}>{t.label}</span>
              <span style={{ fontSize: t.px, fontWeight: 600, letterSpacing: t.px > 30 ? '-1px' : undefined }}>
                The quick brown fox 1234567.89
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionTitle}>
          <span className={styles.num}>05</span>
          <div>
            <h2>圆角 / 阴影</h2>
            <p>3 档圆角 · 3 档阴影弹性,用于卡片、弹窗、下拉菜单等层级。</p>
          </div>
        </div>
        <div className={styles.radiusGrid}>
          {radii.map((r) => (
            <div key={r.name} className={styles.radiusCard} style={{ borderRadius: `var(${r.name})` }}>
              <div className={styles.radiusValue}>{r.v}</div>
              <div className={styles.radiusLabel}>{r.label}</div>
              <div className={styles.swatchToken}>{r.name}</div>
            </div>
          ))}
        </div>
        <div className={styles.radiusGrid} style={{ marginTop: 24 }}>
          {shadows.map((s) => (
            <div
              key={s.name}
              className={styles.radiusCard}
              style={{ boxShadow: `var(${s.name})`, background: 'var(--bg-elev)' }}
            >
              <div className={styles.radiusLabel}>{s.label}</div>
              <div className={styles.swatchToken}>{s.name}</div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionTitle}>
          <span className={styles.num}>06</span>
          <div>
            <h2>使用原则</h2>
            <p>让每个决策都有迹可循。</p>
          </div>
        </div>
        <ol className={styles.principles}>
          <li>
            <strong>中文语义优先</strong> — A 股用户环境,涨红跌绿为唯一正确,严禁反转。
          </li>
          <li>
            <strong>数字等宽</strong> — 所有价格、涨跌幅、指标都用 JetBrains Mono,对齐优于字距。
          </li>
          <li>
            <strong>信息密度 &gt; 装饰</strong> — 研究场景,每一像素都有信息含量。
          </li>
          <li>
            <strong>语义色慎用</strong> — up / down 色彩只服务于涨跌,不得挪作他用。
          </li>
          <li>
            <strong>OKLCH only</strong> — 所有有情绪的颜色必须用 OKLCH,避免深色模式下的灰度塌陷。
          </li>
          <li>
            <strong>Light-first · Dark-ready</strong> — 先设计 Light,再配 Dark。两个主题共享 token 结构。
          </li>
        </ol>
      </section>
    </div>
  );
}
