import type { ReactNode } from 'react';
import type { Locale } from '@/data/site';
import { Footer } from './Footer';
import { LocaleSync } from './LocaleSync';
import { Navbar } from './Navbar';

export function PageShell({
  locale,
  switchHref,
  isHome = false,
  children,
}: {
  locale: Locale;
  switchHref: string;
  isHome?: boolean;
  children: ReactNode;
}) {
  return (
    <div dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col">
      <LocaleSync locale={locale} />
      <div className="ambient-mesh" aria-hidden="true" />
      <Navbar locale={locale} switchHref={switchHref} isHome={isHome} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} switchHref={switchHref} />
    </div>
  );
}
