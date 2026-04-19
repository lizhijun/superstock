import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { SITE_DESCRIPTION, SITE_DESCRIPTION_SHORT, SITE_NAME, SITE_URL } from '@/lib/seo';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} · A股 / 美股研究型看板`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  generator: 'Next.js',
  keywords: [
    '股票看板',
    '股票dashboard',
    '研究型看板',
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
    'OKLCH',
    'Next.js',
    'Supabase',
    'stock dashboard',
    'research terminal',
    'A-shares',
    'US equities',
    'watchlist collections',
    'sentiment analysis',
  ],
  authors: [{ name: 'Terminal' }],
  creator: 'Terminal',
  publisher: 'Terminal',
  referrer: 'origin-when-cross-origin',
  formatDetection: { telephone: false, email: false, address: false },
  alternates: {
    canonical: SITE_URL,
    languages: { 'zh-CN': SITE_URL },
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} · A股 / 美股研究型看板`,
    description: SITE_DESCRIPTION_SHORT,
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} · A股 / 美股研究型看板`,
    description: SITE_DESCRIPTION_SHORT,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

const themeInit = `
try {
  var saved = localStorage.getItem('theme');
  if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
} catch (_) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className={`${inter.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
