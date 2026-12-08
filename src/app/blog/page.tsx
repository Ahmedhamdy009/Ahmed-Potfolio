import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { BLOGS, getBlogPath } from '@/data/blogs';
import { SITE } from '@/data/site';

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
      <section className="pb-10 pt-14 md:pt-20">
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
          <div className="divide-y border-t" style={{ borderColor: 'var(--line)' }}>
            {BLOGS.en.map((article, idx) => (
              <Link
                key={article.slug}
                href={getBlogPath(article, 'en')}
                className="group grid items-start gap-4 py-8 transition-opacity hover:opacity-75 sm:grid-cols-[44px_1fr_auto]"
                style={{ borderColor: 'var(--line)' }}
              >
                <span className="font-mono text-[13px] pt-1" style={{ color: 'var(--muted-2)' }}>
                  0{idx + 1}
                </span>
                <div>
                  <div className="mb-2 flex items-center gap-2 font-mono text-[12px]" style={{ color: 'var(--muted)' }}>
                    <span>{article.tag}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display mb-2 text-[22px] font-bold leading-snug tracking-tight" style={{ color: 'var(--ink)' }}>
                    {article.title}
                  </h2>
                  <p className="max-w-[620px] text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {article.desc}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0" style={{ color: 'var(--muted)' }} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
