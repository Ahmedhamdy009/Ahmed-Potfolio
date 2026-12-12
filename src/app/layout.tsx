import type { Metadata } from 'next';
import { Cairo, Instrument_Serif, Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import { SITE } from '@/data/site';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'Ahmed Hamdy — WordPress & Frontend Engineer',
  description:
    'Ahmed Hamdy is a WordPress & Frontend Engineer crafting fast websites, WooCommerce stores, and modern web interfaces.',
  manifest: '/site.webmanifest',
  icons: {
    icon: SITE.favicon,
    apple: '/assets/images/favicon-300x300.webp',
  },
  openGraph: {
    type: 'website',
    siteName: 'Ahmed Hamdy',
    images: [{ url: SITE.ogImage }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [SITE.ogImage],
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

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Ahmed Hamdy',
      alternateName: 'أحمد حمدي',
      url: SITE.url,
      image: `${SITE.url}${SITE.portrait}`,
      email: SITE.email,
      jobTitle: 'WordPress & Frontend Engineer',
      knowsAbout: [
        'WordPress',
        'WooCommerce',
        'React',
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'Core Web Vitals',
        'Technical SEO',
      ],
      sameAs: SITE.socials.map((s) => s.href),
    },
    {
      '@type': 'WebSite',
      name: 'Ahmed Hamdy Portfolio',
      url: SITE.url,
      inLanguage: ['en', 'ar'],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} ${instrumentSerif.variable} ${cairo.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
