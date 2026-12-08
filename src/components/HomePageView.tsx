import type { Locale } from '@/data/site';
import { BentoHighlights } from './BentoHighlights';
import { BlogPreviewSection } from './BlogPreviewSection';
import { CapabilitiesAndAbout } from './CapabilitiesAndAbout';
import { ContactSection } from './ContactSection';
import { HeroSection } from './HeroSection';
import { PageShell } from './PageShell';
import { PortfolioSection } from './PortfolioSection';

export function HomePageView({ locale }: { locale: Locale }) {
  return (
    <PageShell locale={locale} switchHref={locale === 'ar' ? '/' : '/ar/'} isHome>
      <HeroSection locale={locale} />
      <BentoHighlights locale={locale} />
      <PortfolioSection locale={locale} />
      <CapabilitiesAndAbout locale={locale} />
      <BlogPreviewSection locale={locale} />
      <ContactSection locale={locale} />
    </PageShell>
  );
}
