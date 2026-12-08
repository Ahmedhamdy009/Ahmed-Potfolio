'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getProjectPath, PROJECTS, type Project } from '@/data/projects';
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

function GalleryCard({ project, locale, delay = 0 }: { project: Project; locale: Locale; delay?: number }) {
  const isAr = locale === 'ar';
  const copy = project[locale];
  const hoverScreen = project.gallery[1]?.src ?? project.cover;

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
      className="group"
    >
      <Link href={getProjectPath(project, locale)} className="block">
        <div
          className="relative mb-5 overflow-hidden rounded-2xl"
          style={{ backgroundColor: 'var(--bg-subtle)' }}
        >
          {/* Base Cover Image */}
          <img
            src={project.cover}
            alt={copy.title}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-0"
          />
          {/* Secondary Live UI Screen Crossfade on Hover */}
          <img
            src={hoverScreen}
            alt={`${copy.shortName} preview`}
            loading="lazy"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.02] group-hover:opacity-100"
          />
          {/* Subtle Floating Pill Appearing on Hover Only */}
          <span className="pointer-events-none absolute end-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#0b0b0d]/85 px-3.5 py-1.5 text-[12px] font-semibold text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
            <span>{isAr ? 'دراسة الحالة' : 'Case study'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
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
}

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
  const [hoveredRow, setHoveredRow] = useState<Project | null>(null);

  const featuredFour = PROJECTS.slice(0, 4);
  const indexThree = PROJECTS.slice(4);
  const archiveList =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  if (isArchive) {
    return (
      <section className="pb-28 pt-4">
        <div className="mx-auto w-full max-w-[1200px] px-6">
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
            {archiveList.map((project, idx) => (
              <GalleryCard key={project.id} project={project} locale={locale} delay={(idx % 2) * 0.06} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="pb-24 pt-4 md:pb-32">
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

        {/* 4 Flagship Dual-Screen Hover Works */}
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {featuredFour.map((project, idx) => (
            <GalleryCard key={project.id} project={project} locale={locale} delay={(idx % 2) * 0.08} />
          ))}
        </div>

        {/* Sleek Swiss Editorial Index with Hover Preview Thumbnail */}
        <FadeUp className="relative mt-20 border-t pt-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
              {isAr ? 'مشاريع إضافية' : 'More Selected Builds'}
            </span>
            <span className="hidden text-[12.5px] lg:inline" style={{ color: 'var(--muted-2)' }}>
              {isAr ? 'مرّر المؤشر للمعاينة السريعة' : 'Hover a row to preview'}
            </span>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-[1fr_280px]">
            <div className="divide-y" style={{ borderColor: 'var(--line)' }}>
              {indexThree.map((project, i) => {
                const copy = project[locale];
                const isActive = hoveredRow?.id === project.id;
                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setHoveredRow(project)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className="group grid items-center gap-3 py-5 transition-colors sm:grid-cols-[44px_1.15fr_1fr_auto]"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <span className="font-mono text-[13px]" style={{ color: 'var(--muted-2)' }}>
                      0{i + 5}
                    </span>
                    <Link
                      href={getProjectPath(project, locale)}
                      className={`font-display text-[19px] font-bold tracking-tight transition-transform duration-300 ${
                        isActive ? (isAr ? '-translate-x-1.5' : 'translate-x-1.5') : ''
                      }`}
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

            {/* Desktop Hover Preview Slot — Quiet & Zero Clutter */}
            <div className="hidden aspect-[16/10] w-full overflow-hidden rounded-xl lg:block" style={{ backgroundColor: 'var(--bg-subtle)' }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={(hoveredRow ?? indexThree[0]).id}
                  src={(hoveredRow ?? indexThree[0]).cover}
                  alt={(hoveredRow ?? indexThree[0])[locale].title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
