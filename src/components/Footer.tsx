import Link from 'next/link';
import { SITE, type Locale } from '@/data/site';

interface FooterProps {
  locale: Locale;
  switchHref: string;
}

export function Footer({ locale, switchHref }: FooterProps) {
  const isAr = locale === 'ar';

  return (
    <footer className="border-t py-10" style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg)' }}>
      <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 text-[13.5px]">
        <span style={{ color: 'var(--muted)' }}>
          {isAr ? '© 2026 أحمد حمدي' : '© 2026 Ahmed Hamdy'}
        </span>

        <div className="flex flex-wrap items-center gap-5" style={{ color: 'var(--muted)' }}>
          {SITE.socials.slice(0, 4).map((s) => (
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
        </div>
      </div>
    </footer>
  );
}
