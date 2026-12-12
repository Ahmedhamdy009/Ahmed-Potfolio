import type { ReactNode } from 'react';
import type { Locale } from '@/data/site';
import { EditorialCursor } from './DesignCraftLayer';
import { Footer } from './Footer';
import { LocaleSync } from './LocaleSync';
import { MotionProvider } from './MotionProvider';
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
    <MotionProvider>
      <div dir={locale === 'ar' ? 'rtl' : 'ltr'} className="flex min-h-screen flex-col">
        <LocaleSync locale={locale} />
        <EditorialCursor />
        <Navbar locale={locale} switchHref={switchHref} isHome={isHome} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} switchHref={switchHref} />
      </div>
    </MotionProvider>
  );
}
