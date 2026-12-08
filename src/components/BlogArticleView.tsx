import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { BlogArticle } from '@/data/blogs';
import type { Locale } from '@/data/site';
import { PageShell } from './PageShell';
import { ReadingProgress } from './ReadingProgress';

export function BlogArticleView({ article, locale }: { article: BlogArticle; locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const homeHref = isAr ? '/ar/' : '/';
  const blogHref = isAr ? '/ar/blog-ar/' : '/blog/';
  const switchHref = isAr ? `/blog/${article.altSlug}/` : `/ar/blog/${article.altSlug}/`;
  const contactHref = isAr ? '/ar/#contact' : '/#contact';

  return (
    <PageShell locale={locale} switchHref={switchHref}>
      <ReadingProgress />
      <section className="pb-8 pt-12 md:pt-16">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div className="mb-4 flex items-center gap-2 text-[13.5px] font-semibold" style={{ color: 'var(--muted)' }}>
            <Link href={homeHref} className="hover:text-[var(--ink)]">
              {isAr ? 'الرئيسية' : 'Home'}
            </Link>
            <span>/</span>
            <Link href={blogHref} className="hover:text-[var(--ink)]">
              {isAr ? 'المقالات' : 'Articles'}
            </Link>
          </div>

          <span className="mb-2.5 block text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            {article.tag} · {article.readTime}
          </span>
          <h1 className="mb-4 text-[28px] font-extrabold leading-tight tracking-tight sm:text-[42px]" style={{ color: 'var(--ink)' }}>
            {article.title}
          </h1>
          <p className="text-[17px] leading-relaxed" style={{ color: 'var(--muted)' }}>
            {article.desc}
          </p>
        </div>
      </section>

      <section className="pb-24 pt-2">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div
            className="mb-9 overflow-hidden rounded-[24px] border shadow-md"
            style={{ borderColor: 'var(--line-strong)', backgroundColor: 'var(--bg-alt)' }}
          >
            <img src={article.img} alt={article.title} className="aspect-[16/9] w-full object-cover" />
          </div>

          <article
            className="article-prose"
            dangerouslySetInnerHTML={{ __html: article.bodyHtml || `<p>${article.desc}</p>` }}
          />

          <div
            className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[22px] border p-7"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line-strong)' }}
          >
            <div>
              <h3 className="mb-1 text-[19px] font-extrabold" style={{ color: 'var(--ink)' }}>
                {isAr ? 'تريد تطبيق نفس المعايير على موقعك أو فريقك؟' : 'Want this engineering standard on your product?'}
              </h3>
              <p className="text-[14.5px]" style={{ color: 'var(--muted)' }}>
                {isAr
                  ? 'تواصل معي مباشرة لمناقشة مشروعك أو فرصة عمل.'
                  : 'Reach out directly to discuss a role or commercial build.'}
              </p>
            </div>
            <Link
              href={contactHref}
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <span>{isAr ? 'تواصل الآن' : 'Get in Touch'}</span>
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
