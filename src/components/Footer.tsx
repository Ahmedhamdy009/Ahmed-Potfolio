'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { SITE, type Locale } from '@/data/site';

interface FooterProps {
  locale: Locale;
  switchHref: string;
}

export function Footer({ locale, switchHref }: FooterProps) {
  const isAr = locale === 'ar';

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t py-10" style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg)' }}>
      <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 text-[13.5px]">
        <div className="flex items-center gap-4" style={{ color: 'var(--muted)' }}>
          <span>{isAr ? '© 2026 أحمد حمدي' : '© 2026 Ahmed Hamdy'}</span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('ah:open-resume'))}
            className="cursor-pointer font-medium transition-colors hover:text-[var(--ink)]"
          >
            {isAr ? 'السيرة الذاتية' : 'Resume'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-5" style={{ color: 'var(--muted)' }}>
          {SITE.socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--ink)]"
            >
              {s.name}
            </a>
          ))}
          <Link href={switchHref} className="font-semibold transition-colors hover:text-[var(--ink)]">
            {isAr ? 'English' : 'العربية'}
          </Link>
          <button
            type="button"
            onClick={scrollTop}
            aria-label={isAr ? 'العودة للأعلى' : 'Back to top'}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
            style={{ borderColor: 'var(--line-strong)' }}
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
