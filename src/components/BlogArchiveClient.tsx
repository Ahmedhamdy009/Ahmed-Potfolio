'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BLOGS, getBlogPath } from '@/data/blogs';
import type { Locale } from '@/data/site';

export function BlogArchiveClient({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const articles = BLOGS[locale];
  const tags = [isAr ? 'الكل' : 'All', ...Array.from(new Set(articles.map((a) => a.tag)))];
  const [selectedTag, setSelectedTag] = useState(tags[0]);

  const filtered =
    selectedTag === tags[0] ? articles : articles.filter((a) => a.tag === selectedTag);

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-6 border-b" style={{ borderColor: 'var(--line)' }} role="tablist">
        {tags.map((tag) => {
          const active = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedTag(tag)}
              className="relative cursor-pointer pb-3 text-[14px] font-medium transition-colors"
              style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
            >
              {tag}
              {active && (
                <motion.span
                  layoutId={isAr ? 'blogTabAr' : 'blogTabEn'}
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-x-0 bottom-[-1px] h-[2px]"
                  style={{ backgroundColor: 'var(--ink)' }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="divide-y border-t" style={{ borderColor: 'var(--line)' }}>
        {filtered.map((article, idx) => (
          <Link
            key={article.slug}
            href={getBlogPath(article, locale)}
            className="group grid items-start gap-4 py-8 transition-opacity hover:opacity-75 sm:grid-cols-[44px_1fr_auto]"
            style={{ borderColor: 'var(--line)' }}
          >
            <span className="pt-1 font-mono text-[13px]" style={{ color: 'var(--muted-2)' }}>
              0{idx + 1}
            </span>
            <div>
              <div className="mb-2 flex items-center gap-2 font-mono text-[12px]" style={{ color: 'var(--muted)' }}>
                <span>{article.tag}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="font-display mb-2 text-[21px] font-bold leading-snug tracking-tight sm:text-[22px]" style={{ color: 'var(--ink)' }}>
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
    </>
  );
}
