import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { BLOGS, getBlogPath } from '@/data/blogs';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Technical Guides & Articles — Ahmed Hamdy',
  description: 'Engineering playbooks on WooCommerce speed, Core Web Vitals, WordPress architecture, and responsive frontend systems.',
  alternates: {
    canonical: `${SITE.url}/blog/`,
    languages: { en: `${SITE.url}/blog/`, ar: `${SITE.url}/ar/blog-ar/` },
  },
};

export default function BlogArchivePage() {
  return (
    <PageShell locale="en" switchHref="/ar/blog-ar/">
      <section className="pb-8 pt-12 md:pt-16">
        <div className="mx-auto w-full max-w-[1160px] px-5">
          <div className="mb-4 flex items-center gap-2 text-[13.5px] font-semibold" style={{ color: 'var(--muted)' }}>
            <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--ink)' }}>Articles</span>
          </div>
          <h1 className="mb-3 text-[32px] font-extrabold tracking-tight sm:text-[48px]" style={{ color: 'var(--ink)' }}>
            Technical Guides &amp; Insights
          </h1>
          <p className="max-w-[660px] text-[17px]" style={{ color: 'var(--muted)' }}>
            Practical engineering notes on WooCommerce optimization, Core Web Vitals, and clean WordPress &amp; frontend systems.
          </p>
        </div>
      </section>

      <section className="pb-24 pt-2">
        <div className="mx-auto w-full max-w-[1160px] px-5">
          <div className="grid gap-6 md:grid-cols-3">
            {BLOGS.en.map((article) => (
              <Link
                key={article.slug}
                href={getBlogPath(article, 'en')}
                className="group flex flex-col overflow-hidden rounded-[22px] border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <div className="aspect-[16/10] overflow-hidden" style={{ backgroundColor: 'var(--bg-alt)' }}>
                  <img
                    src={article.img}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-5">
                  <span className="text-[12px] font-bold" style={{ color: 'var(--accent)' }}>
                    {article.tag} · {article.readTime}
                  </span>
                  <h2 className="text-[17.5px] font-extrabold leading-snug" style={{ color: 'var(--ink)' }}>
                    {article.title}
                  </h2>
                  <p className="line-clamp-3 text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {article.desc}
                  </p>
                  <span
                    className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[13.5px] font-bold group-hover:text-[var(--accent)]"
                    style={{ color: 'var(--ink)' }}
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
