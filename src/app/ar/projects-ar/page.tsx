import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { PortfolioSection } from '@/components/PortfolioSection';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'الأعمال ودراسات الحالة — أحمد حمدي',
  description: 'استعرض سبعة مشاريع حية في ووردبريس وووكومرس والعقارات والضيافة من تنفيذ أحمد حمدي.',
  alternates: {
    canonical: `${SITE.url}/ar/projects-ar/`,
    languages: { en: `${SITE.url}/project/`, ar: `${SITE.url}/ar/projects-ar/` },
  },
};

export default function ArabicProjectsArchivePage() {
  return (
    <PageShell locale="ar" switchHref="/project/">
      <section className="pb-6 pt-12 md:pt-16">
        <div className="mx-auto w-full max-w-[1160px] px-5">
          <div className="mb-4 flex items-center gap-2 text-[13.5px] font-semibold" style={{ color: 'var(--muted)' }}>
            <Link href="/ar/" className="hover:text-[var(--ink)]">الرئيسية</Link>
            <span>/</span>
            <span style={{ color: 'var(--ink)' }}>الأعمال</span>
          </div>
          <h1 className="mb-3 text-[32px] font-extrabold tracking-tight sm:text-[46px]" style={{ color: 'var(--ink)' }}>
            الأعمال ودراسات الحالة
          </h1>
          <p className="max-w-[660px] text-[17px]" style={{ color: 'var(--muted)' }}>
            سبعة مشاريع حية في ووردبريس وووكومرس والعقارات والضيافة — يمكنك معاينة كل مشروع حياً أو استعراض تفاصيله الهندسية.
          </p>
        </div>
      </section>
      <PortfolioSection locale="ar" isArchive />
    </PageShell>
  );
}
