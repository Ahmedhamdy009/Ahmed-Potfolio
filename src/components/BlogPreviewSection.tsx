'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOGS, getBlogPath } from '@/data/blogs';
import type { Locale } from '@/data/site';
import { FadeUp } from './MotionPrimitives';

export function BlogPreviewSection({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const items = BLOGS[locale].slice(0, 3);

  return (
    <section className="py-16 md:py-22">
      <div className="mx-auto w-full max-w-[1160px] px-5">
        <FadeUp className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 block text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              {isAr ? 'مقالات تقنية' : 'Technical Writing'}
            </span>
            <h2 className="text-[26px] font-extrabold tracking-tight sm:text-[34px]" style={{ color: 'var(--ink)' }}>
              {isAr ? 'أدلة عملية في الأداء وووكومرس.' : 'Engineering notes on speed, WooCommerce & clean UI.'}
            </h2>
          </div>
          <Link
            href={isAr ? '/ar/blog-ar/' : '/blog/'}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] font-bold transition-colors hover:border-[var(--ink)]"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--line-strong)',
              color: 'var(--ink)',
            }}
          >
            <span>{isAr ? 'جميع المقالات (6)' : 'All 6 Articles'}</span>
            <Arrow className="h-4 w-4" />
          </Link>
        </FadeUp>

        <div className="grid gap-5 md:grid-cols-3">
          {items.map((article, idx) => (
            <FadeUp key={article.slug} delay={idx * 0.05}>
              <Link
                href={getBlogPath(article, locale)}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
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
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <span className="text-[12px] font-bold" style={{ color: 'var(--accent)' }}>
                    {article.tag} · {article.readTime}
                  </span>
                  <h3 className="text-[17px] font-extrabold leading-snug" style={{ color: 'var(--ink)' }}>
                    {article.title}
                  </h3>
                  <p className="line-clamp-2 text-[13.8px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {article.desc}
                  </p>
                  <span
                    className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[13px] font-bold group-hover:text-[var(--accent)]"
                    style={{ color: 'var(--ink)' }}
                  >
                    <span>{isAr ? 'اقرأ المقال' : 'Read Article'}</span>
                    <Arrow className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
