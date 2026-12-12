import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { SITE } from '@/data/site';
import { BlogArchiveClient } from '@/components/BlogArchiveClient';

export const metadata: Metadata = {
  title: 'Technical Writing — Ahmed Hamdy',
  description: 'Engineering notes on WooCommerce performance, Core Web Vitals, WordPress architecture, and clean frontend systems.',
  alternates: {
    canonical: `${SITE.url}/blog/`,
    languages: { en: `${SITE.url}/blog/`, ar: `${SITE.url}/ar/blog-ar/` },
  },
};

export default function BlogArchivePage() {
  return (
    <PageShell locale="en" switchHref="/ar/blog-ar/">
      <section className="pb-8 pt-14 md:pt-20">
        <div className="mx-auto w-full max-w-[920px] px-6">
          <div className="mb-6 flex items-center gap-2 text-[13px] font-medium" style={{ color: 'var(--muted)' }}>
            <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--ink)' }}>Writing</span>
          </div>
          <h1 className="font-display mb-4 text-[34px] font-bold tracking-tight sm:text-[52px]" style={{ color: 'var(--ink)' }}>
            Technical Writing
          </h1>
          <p className="max-w-[600px] text-[16.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
            Practical engineering playbooks on WooCommerce speed, Core Web Vitals, and clean WordPress &amp; frontend systems.
          </p>
        </div>
      </section>

      <section className="pb-28 pt-2">
        <div className="mx-auto w-full max-w-[920px] px-6">
          <BlogArchiveClient locale="en" />
        </div>
      </section>
    </PageShell>
  );
}
