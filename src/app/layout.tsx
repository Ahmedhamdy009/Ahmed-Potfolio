import type { Metadata } from 'next';
import { Cairo, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { SITE } from '@/data/site';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700', '800'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'Ahmed Hamdy — WordPress & Frontend Engineer',
  description:
    'Ahmed Hamdy is a WordPress & Frontend Engineer building sub-second websites, WooCommerce stores, and modern web products.',
  icons: {
    icon: SITE.favicon,
  },
  openGraph: {
    type: 'website',
    siteName: 'Ahmed Hamdy',
    images: [{ url: SITE.ogImage }],
  },
};

const THEME_INIT_SCRIPT = `
(function(){
  try {
    var t = localStorage.getItem('ah_theme');
    document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
    if (window.location.pathname === '/ar' || window.location.pathname.indexOf('/ar/') === 0) {
      document.documentElement.lang = 'ar';
      document.documentElement.dir = 'rtl';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="light"
      suppressHydrationWarning
      className={`${jakarta.variable} ${cairo.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
