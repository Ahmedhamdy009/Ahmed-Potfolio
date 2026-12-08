'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { Locale } from '@/data/site';

interface NavbarProps {
  locale: Locale;
  switchHref: string;
  isHome?: boolean;
}

export function Navbar({ locale, switchHref, isHome = false }: NavbarProps) {
  const isAr = locale === 'ar';
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ah_theme');
      const next = saved === 'dark' ? 'dark' : 'light';
      setTheme(next);
      document.documentElement.setAttribute('data-theme', next);
    } catch {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('ah_theme', next);
    } catch {}
  };

  const homeHref = isAr ? '/ar/' : '/';
  const workHref = isHome ? '#projects' : isAr ? '/ar/projects-ar/' : '/project/';
  const capHref = isHome ? '#capabilities' : isAr ? '/ar/#capabilities' : '/#capabilities';
  const aboutHref = isHome ? '#about' : isAr ? '/ar/#about' : '/#about';
  const blogHref = isAr ? '/ar/blog-ar/' : '/blog/';
  const contactHref = isHome ? '#contact' : isAr ? '/ar/#contact' : '/#contact';

  const links = isAr
    ? [
        { href: workHref, label: 'الأعمال' },
        { href: capHref, label: 'الخبرات والخدمات' },
        { href: aboutHref, label: 'عنّي' },
        { href: blogHref, label: 'المقالات' },
      ]
    : [
        { href: workHref, label: 'Work' },
        { href: capHref, label: 'Capabilities' },
        { href: aboutHref, label: 'About' },
        { href: blogHref, label: 'Articles' },
      ];

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl transition-colors"
      style={{ backgroundColor: 'var(--nav-bg)', borderColor: 'var(--line)' }}
    >
      <div className="mx-auto flex h-[70px] w-full max-w-[1160px] items-center justify-between gap-4 px-5">
        <Link href={homeHref} className="inline-flex items-center gap-2.5 font-extrabold tracking-tight">
          <span
            className="grid h-8 w-8 place-items-center rounded-[9px] text-xs font-extrabold tracking-tighter transition-colors"
            style={{
              backgroundColor: theme === 'dark' ? '#ffffff' : '#090d16',
              color: theme === 'dark' ? '#090d16' : '#ffffff',
            }}
          >
            AH
          </span>
          <span className="text-[15px]" style={{ color: 'var(--ink)' }}>
            {isAr ? 'أحمد حمدي' : 'Ahmed Hamdy'}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label={isAr ? 'القائمة الرئيسية' : 'Main Navigation'}>
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-[14px] font-semibold transition-colors hover:bg-[var(--bg-alt)] hover:text-[var(--ink)]"
              style={{ color: 'var(--muted)' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? isAr
                  ? 'التبديل للوضع الفاتح'
                  : 'Switch to light mode'
                : isAr
                  ? 'التبديل للوضع الداكن'
                  : 'Switch to dark mode'
            }
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--ink)]"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line-strong)', color: 'var(--ink-2)' }}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href={switchHref}
            hrefLang={isAr ? 'en' : 'ar'}
            className="inline-flex h-9 items-center justify-center rounded-full border px-3 text-[13px] font-bold transition-colors hover:border-[var(--ink)]"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line-strong)', color: 'var(--ink-2)' }}
          >
            {isAr ? 'EN' : 'عربي'}
          </Link>

          <Link
            href={contactHref}
            className="hidden h-9 items-center justify-center rounded-full px-4 text-[13.5px] font-bold transition-all hover:-translate-y-0.5 md:inline-flex"
            style={{
              backgroundColor: theme === 'dark' ? '#ffffff' : '#090d16',
              color: theme === 'dark' ? '#090d16' : '#ffffff',
            }}
          >
            {isAr ? 'تواصل / توظيف' : 'Hire / Contact'}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={isAr ? 'القائمة' : 'Menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border md:hidden"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t md:hidden"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-[15px] font-bold hover:bg-[var(--bg-alt)]"
                  style={{ color: 'var(--ink-2)' }}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={contactHref}
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full py-3 text-[14.5px] font-bold text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                {isAr ? 'تواصل / توظيف' : 'Hire / Contact'}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
