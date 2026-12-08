'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectGalleryItem } from '@/data/projects';
import type { Locale } from '@/data/site';

export function CaseStudyGallery({
  gallery,
  title,
  locale,
}: {
  gallery: ProjectGalleryItem[];
  title: string;
  locale: Locale;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = gallery[activeIndex] ?? gallery[0];

  return (
    <div className="mb-10">
      <div
        className="mb-4 overflow-hidden rounded-[26px] border shadow-lg"
        style={{ borderColor: 'var(--line-strong)', backgroundColor: 'var(--bg-alt)' }}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.src}
              src={current.src}
              alt={title}
              initial={{ opacity: 0.25, scale: 1.01 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.28 }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {gallery.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="cursor-pointer rounded-full border px-4 py-2 text-[13.5px] font-bold transition-all"
              style={{
                backgroundColor: active ? 'var(--ink)' : 'var(--surface)',
                color: active ? 'var(--bg)' : 'var(--muted)',
                borderColor: active ? 'var(--ink)' : 'var(--line-strong)',
              }}
            >
              {locale === 'ar' ? item.labelAr : item.labelEn}
            </button>
          );
        })}
      </div>
    </div>
  );
}
