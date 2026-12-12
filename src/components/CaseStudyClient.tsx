'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import type { Project } from '@/data/projects';
import type { Locale } from '@/data/site';
import { LiveSandboxModal } from './LiveSandboxModal';

export function CaseStudyGallery({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const isAr = locale === 'ar';
  const [activeIndex, setActiveIndex] = useState(0);
  const [sandboxProject, setSandboxProject] = useState<Project | null>(null);

  const gallery = project.gallery;
  const total = gallery.length;
  const current = gallery[activeIndex] ?? gallery[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (sandboxProject || total < 2) return;
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (isAr ? (i - 1 + total) % total : (i + 1) % total));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (isAr ? (i + 1) % total : (i - 1 + total) % total));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sandboxProject, total, isAr]);

  return (
    <div className="mb-14">
      <div className="relative mb-5 overflow-hidden rounded-2xl" style={{ backgroundColor: 'var(--bg-subtle)' }}>
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.src}
              src={current.src}
              alt={project[locale].title}
              decoding="async"
              fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.25 }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i - 1 + total) % total)}
                aria-label={isAr ? 'الصورة السابقة' : 'Previous screen'}
                className="absolute start-4 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/25 bg-[#0b0b0d]/75 text-white backdrop-blur-md transition-colors hover:bg-[#0b0b0d]"
              >
                {isAr ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i + 1) % total)}
                aria-label={isAr ? 'الصورة التالية' : 'Next screen'}
                className="absolute end-4 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/25 bg-[#0b0b0d]/75 text-white backdrop-blur-md transition-colors hover:bg-[#0b0b0d]"
              >
                {isAr ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setSandboxProject(project)}
            className="absolute bottom-4 start-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-[#0b0b0d]/80 px-4 py-2 text-[12.5px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-[#0b0b0d]"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>{isAr ? 'افتح بيئة التجربة' : 'Launch Sandbox'}</span>
          </button>

          <span className="absolute bottom-4 end-4 rounded-full bg-[#0b0b0d]/75 px-3 py-1 font-mono text-[11.5px] text-white backdrop-blur-md">
            0{activeIndex + 1} / 0{total}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-6 border-b" style={{ borderColor: 'var(--line)' }}>
        {gallery.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="cursor-pointer border-b-2 pb-3 text-[13.5px] font-semibold transition-colors"
              style={{
                borderColor: active ? 'var(--ink)' : 'transparent',
                color: active ? 'var(--ink)' : 'var(--muted)',
              }}
            >
              {isAr ? item.labelAr : item.labelEn}
            </button>
          );
        })}
      </div>

      <LiveSandboxModal
        project={sandboxProject}
        onClose={() => setSandboxProject(null)}
        onSelectProject={setSandboxProject}
        locale={locale}
      />
    </div>
  );
}
