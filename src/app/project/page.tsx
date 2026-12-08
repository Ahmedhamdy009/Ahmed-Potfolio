import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { PortfolioSection } from '@/components/PortfolioSection';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Selected Work & Case Studies — Ahmed Hamdy',
  description: 'Explore seven live WordPress, WooCommerce, real estate, and hospitality web builds engineered by Ahmed Hamdy.',
  alternates: {
    canonical: `${SITE.url}/project/`,
    languages: { en: `${SITE.url}/project/`, ar: `${SITE.url}/ar/projects-ar/` },
  },
};

export default function ProjectsArchivePage() {
  return (
    <PageShell locale="en" switchHref="/ar/projects-ar/">
      <section className="pb-6 pt-12 md:pt-16">
        <div className="mx-auto w-full max-w-[1160px] px-5">
          <div className="mb-4 flex items-center gap-2 text-[13.5px] font-semibold" style={{ color: 'var(--muted)' }}>
            <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--ink)' }}>Work</span>
          </div>
          <h1 className="mb-3 text-[32px] font-extrabold tracking-tight sm:text-[48px]" style={{ color: 'var(--ink)' }}>
            Selected Work &amp; Case Studies
          </h1>
          <p className="max-w-[660px] text-[17px]" style={{ color: 'var(--muted)' }}>
            Seven live WordPress, WooCommerce, real estate, and hospitality platforms — inspect live builds or view engineering breakdowns.
          </p>
        </div>
      </section>
      <PortfolioSection locale="en" isArchive />
    </PageShell>
  );
}
