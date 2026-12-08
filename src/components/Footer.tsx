import Link from 'next/link';
import { SITE, type Locale } from '@/data/site';

interface FooterProps {
  locale: Locale;
  switchHref: string;
}

export function Footer({ locale, switchHref }: FooterProps) {
  const isAr = locale === 'ar';
  const homeHref = isAr ? '/ar/' : '/';
  const workHref = isAr ? '/ar/projects-ar/' : '/project/';
  const blogHref = isAr ? '/ar/blog-ar/' : '/blog/';
  const capHref = isAr ? '/ar/#capabilities' : '/#capabilities';
  const contactHref = isAr ? '/ar/#contact' : '/#contact';

  return (
    <footer className="border-t py-14" style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg)' }}>
      <div className="mx-auto w-full max-w-[1160px] px-5">
        <div
          className="grid gap-10 border-b pb-10 md:grid-cols-[1.5fr_1fr_1fr]"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <Link href={homeHref} className="mb-3 inline-flex items-center gap-2.5 font-extrabold">
              <span
                className="grid h-8 w-8 place-items-center rounded-[9px] text-xs font-extrabold"
                style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
              >
                AH
              </span>
              <span className="text-[15px]" style={{ color: 'var(--ink)' }}>
                {isAr ? 'أحمد حمدي' : 'Ahmed Hamdy'}
              </span>
            </Link>
            <p className="mb-5 max-w-[390px] text-[14.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              {isAr
                ? 'مطور ووردبريس وواجهات أمامية أصمم مواقع ومتاجر ووكومرس فائقة السرعة ومبنية وفق معايير هندسية دقيقة للشركات والعملاء.'
                : 'WordPress & Frontend Engineer building sub-second websites, WooCommerce flagships, and modern web interfaces for companies and clients.'}
            </p>
            <div className="flex flex-wrap gap-2">
              {SITE.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border px-3 py-1.5 text-[12.5px] font-semibold transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                  style={{
                    borderColor: 'var(--line)',
                    backgroundColor: 'var(--surface-subtle)',
                    color: 'var(--muted)',
                  }}
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3.5 text-[13.5px] font-bold" style={{ color: 'var(--ink)' }}>
              {isAr ? 'التنقل' : 'Navigation'}
            </h4>
            <div className="flex flex-col gap-2.5 text-[14px]" style={{ color: 'var(--muted)' }}>
              <Link href={homeHref} className="hover:text-[var(--ink)]">
                {isAr ? 'الرئيسية' : 'Home'}
              </Link>
              <Link href={workHref} className="hover:text-[var(--ink)]">
                {isAr ? 'الأعمال ودراسات الحالة' : 'Work & Case Studies'}
              </Link>
              <Link href={capHref} className="hover:text-[var(--ink)]">
                {isAr ? 'الخبرات والخدمات' : 'Capabilities'}
              </Link>
              <Link href={blogHref} className="hover:text-[var(--ink)]">
                {isAr ? 'المقالات التقنية' : 'Technical Articles'}
              </Link>
              <Link href={contactHref} className="hover:text-[var(--ink)]">
                {isAr ? 'تواصل / توظيف' : 'Contact / Hire'}
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-3.5 text-[13.5px] font-bold" style={{ color: 'var(--ink)' }}>
              {isAr ? 'قنوات مباشرة' : 'Direct Channels'}
            </h4>
            <div className="flex flex-col gap-2.5 text-[14px]" style={{ color: 'var(--muted)' }}>
              <a
                href={SITE.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-mono hover:text-[var(--ink)]"
              >
                {SITE.phoneDisplay}
              </a>
              <a href={`mailto:${SITE.email}`} className="hover:text-[var(--ink)]">
                {SITE.email}
              </a>
              <Link href={switchHref} className="hover:text-[var(--ink)]">
                {isAr ? 'English Version' : 'النسخة العربية'}
              </Link>
            </div>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3 pt-6 text-[13px]"
          style={{ color: 'var(--muted-2)' }}
        >
          <span>{isAr ? '© 2026 أحمد حمدي. جميع الحقوق محفوظة.' : '© 2026 Ahmed Hamdy. All rights reserved.'}</span>
          <span>
            {isAr
              ? 'مطور ووردبريس وواجهات أمامية · مبني بـ Next.js و TypeScript'
              : 'WordPress & Frontend Engineer · Built with Next.js & TypeScript'}
          </span>
        </div>
      </div>
    </footer>
  );
}
