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
    <div className="mb-14">
      <div className="mb-5 overflow-hidden rounded-2xl" style={{ backgroundColor: 'var(--bg-subtle)' }}>
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.src}
              src={current.src}
              alt={title}
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.25 }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>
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
              {locale === 'ar' ? item.labelAr : item.labelEn}
            </button>
          );
        })}
      </div>
    </div>
  );
}
