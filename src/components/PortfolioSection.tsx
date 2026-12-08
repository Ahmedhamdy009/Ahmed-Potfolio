'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getProjectPath, PROJECTS } from '@/data/projects';
import type { Locale } from '@/data/site';
import { EASE_OUT, FadeUp } from './MotionPrimitives';

type FilterKey = 'all' | 'woocommerce' | 'wordpress' | 'real-estate' | 'frontend';

const FILTERS: Record<Locale, { key: FilterKey; label: string }[]> = {
  en: [
    { key: 'all', label: 'All' },
    { key: 'woocommerce', label: 'WooCommerce' },
    { key: 'wordpress', label: 'WordPress' },
    { key: 'real-estate', label: 'Real Estate' },
    { key: 'frontend', label: 'Frontend' },
  ],
  ar: [
    { key: 'all', label: 'الكل' },
    { key: 'woocommerce', label: 'ووكومرس' },
    { key: 'wordpress', label: 'ووردبريس' },
    { key: 'real-estate', label: 'عقارات' },
    { key: 'frontend', label: 'واجهات أمامية' },
  ],
};

export function PortfolioSection({
  locale,
  isArchive = false,
}: {
  locale: Locale;
  isArchive?: boolean;
}) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const [filter, setFilter] = useState<FilterKey>('all');

  const featuredFour = PROJECTS.slice(0, 4);
  const indexThree = PROJECTS.slice(4);
  const archiveList =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  if (isArchive) {
    return (
      <section className="pb-28 pt-4">
        <div className="mx-auto w-full max-w-[1200px] px-6">
          {/* Minimal Underline Filter Tabs */}
          <div className="mb-12 flex flex-wrap gap-6 border-b" style={{ borderColor: 'var(--line)' }}>
            {FILTERS[locale].map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className="relative cursor-pointer pb-3.5 text-[14.5px] font-medium transition-colors"
                  style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="archiveTabUnderline"
                      className="absolute inset-x-0 bottom-[-1px] h-[2px]"
                      style={{ backgroundColor: 'var(--ink)' }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
            {archiveList.map((project, idx) => {
              const copy = project[locale];
              return (
                <FadeUp key={project.id} delay={(idx % 2) * 0.06}>
                  <article className="group">
                    <Link href={getProjectPath(project, locale)} className="block">
                      <div
                        className="mb-4 overflow-hidden rounded-2xl"
                        style={{ backgroundColor: 'var(--bg-subtle)' }}
                      >
                        <img
                          src={project.cover}
                          alt={copy.title}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </Link>
                    <div className="flex items-baseline justify-between gap-4">
                      <Link href={getProjectPath(project, locale)}>
                        <h2
                          className="font-display text-[21px] font-bold tracking-tight transition-opacity group-hover:opacity-75"
                          style={{ color: 'var(--ink)' }}
                        >
                          {copy.shortName}
                        </h2>
                      </Link>
                      <span className="font-mono text-[12.5px]" style={{ color: 'var(--muted)' }}>
                        {project.year}
                      </span>
                    </div>
                    <p className="mt-1 text-[14.5px]" style={{ color: 'var(--muted)' }}>
                      {copy.categoryLabel} — {copy.outcome}
                    </p>
                    <div className="mt-3 flex items-center gap-5 text-[13.5px] font-medium">
                      <Link
                        href={getProjectPath(project, locale)}
                        className="inline-flex items-center gap-1 transition-opacity hover:opacity-70"
                        style={{ color: 'var(--ink)' }}
                      >
                        <span>{isAr ? 'دراسة الحالة' : 'Case study'}</span>
                        <Arrow className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                        style={{ color: 'var(--muted)' }}
                      >
                        <span>{isAr ? 'الموقع المباشر' : 'Live site'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="pb-24 pt-8 md:pb-32">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <FadeUp className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 block font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
              {isAr ? '01 / الأعمال المختارة' : '01 / Selected Work'}
            </span>
            <h2
              className="font-display text-[30px] font-bold tracking-tight sm:text-[42px]"
              style={{ color: 'var(--ink)' }}
            >
              {isAr ? 'مشاريع حقيقية قيد التشغيل.' : 'Selected commercial builds.'}
            </h2>
          </div>

          <Link
            href={isAr ? '/ar/projects-ar/' : '/project/'}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold transition-opacity hover:opacity-70"
            style={{ color: 'var(--ink)' }}
          >
            <span>{isAr ? 'عرض كل المشاريع (7)' : 'View all 7 projects'}</span>
            <Arrow className="h-4 w-4" />
          </Link>
        </FadeUp>

        {/* 4 Large Borderless Art-Gallery Works */}
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {featuredFour.map((project, idx) => {
            const copy = project[locale];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: (idx % 2) * 0.08, ease: EASE_OUT }}
                className="group"
              >
                <Link href={getProjectPath(project, locale)} className="block">
                  <div
                    className="mb-5 overflow-hidden rounded-2xl"
                    style={{ backgroundColor: 'var(--bg-subtle)' }}
                  >
                    <img
                      src={project.cover}
                      alt={copy.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>

                <div className="flex items-baseline justify-between gap-4">
                  <Link href={getProjectPath(project, locale)}>
                    <h3
                      className="font-display text-[22px] font-bold tracking-tight transition-opacity group-hover:opacity-70"
                      style={{ color: 'var(--ink)' }}
                    >
                      {copy.shortName}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-3 text-[13px]" style={{ color: 'var(--muted)' }}>
                    <span>{copy.categoryLabel}</span>
                    <span className="font-mono opacity-60">{project.year}</span>
                  </div>
                </div>

                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[14.5px]" style={{ color: 'var(--muted)' }}>
                    {copy.outcome}
                  </p>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13.5px] font-semibold transition-opacity hover:opacity-70"
                    style={{ color: 'var(--ink)' }}
                  >
                    <span>{isAr ? 'مباشر' : 'Live'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Sleek Swiss Editorial Index for Additional Projects */}
        <FadeUp className="mt-20 border-t pt-6" >
          <div className="mb-4 text-[12.5px] font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
            {isAr ? 'مشاريع إضافية' : 'More Selected Builds'}
          </div>
          <div className="divide-y" style={{ borderColor: 'var(--line)' }}>
            {indexThree.map((project, i) => {
              const copy = project[locale];
              return (
                <div
                  key={project.id}
                  className="group grid items-center gap-3 py-5 transition-colors sm:grid-cols-[44px_1.2fr_1fr_auto]"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <span className="font-mono text-[13px]" style={{ color: 'var(--muted-2)' }}>
                    0{i + 5}
                  </span>
                  <Link
                    href={getProjectPath(project, locale)}
                    className="font-display text-[19px] font-bold tracking-tight transition-opacity group-hover:opacity-70"
                    style={{ color: 'var(--ink)' }}
                  >
                    {copy.shortName}
                  </Link>
                  <span className="text-[14px]" style={{ color: 'var(--muted)' }}>
                    {copy.categoryLabel}
                  </span>
                  <div className="flex items-center gap-5 text-[13.5px] font-medium">
                    <Link
                      href={getProjectPath(project, locale)}
                      className="inline-flex items-center gap-1 transition-opacity hover:opacity-70"
                      style={{ color: 'var(--ink)' }}
                    >
                      <span>{isAr ? 'التفاصيل' : 'Case study'}</span>
                      <Arrow className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                      style={{ color: 'var(--muted)' }}
                    >
                      <span>{isAr ? 'مباشر' : 'Live'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
