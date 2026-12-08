import type { Locale } from '@/data/site';
import { ContactSection } from './ContactSection';
import { EditorialWritingSection } from './EditorialWritingSection';
import { ExpertiseSection } from './ExpertiseSection';
import { HeroSection } from './HeroSection';
import { PageShell } from './PageShell';
import { PortfolioSection } from './PortfolioSection';

export function HomePageView({ locale }: { locale: Locale }) {
  return (
    <PageShell locale={locale} switchHref={locale === 'ar' ? '/' : '/ar/'} isHome>
      <HeroSection locale={locale} />
      <PortfolioSection locale={locale} />
      <ExpertiseSection locale={locale} />
      <EditorialWritingSection locale={locale} />
      <ContactSection locale={locale} />
    </PageShell>
  );
}
