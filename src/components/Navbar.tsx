'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Grid3X3, Menu, Moon, Sun, X } from 'lucide-react';
import type { Locale } from '@/data/site';
import { BlueprintOverlay } from './DesignCraftLayer';
import { ResumeModal } from './ResumeModal';

interface NavbarProps {
  locale: Locale;
  switchHref: string;
  isHome?: boolean;
}

export function Navbar({ locale, switchHref, isHome = false }: NavbarProps) {
  const isAr = locale === 'ar';
  const pathname = usePathname() || '/';
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [blueprint, setBlueprint] = useState(false);
  const [activeHash, setActiveHash] = useState<string>('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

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

  useEffect(() => {
    const openHandler = () => setResumeOpen(true);
    const escHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('ah:open-resume', openHandler);
    window.addEventListener('keydown', escHandler);
    return () => {
      window.removeEventListener('ah:open-resume', openHandler);
      window.removeEventListener('keydown', escHandler);
    };
  }, []);

  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === 'undefined') return;
    const ids = ['projects', 'expertise', 'contact'];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-38% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    const onScrollTop = () => {
      if (window.scrollY < 180) setActiveHash('');
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, [isHome]);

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
  const expHref = isHome ? '#expertise' : isAr ? '/ar/#expertise' : '/#expertise';
  const blogHref = isAr ? '/ar/blog-ar/' : '/blog/';
  const contactHref = isHome ? '#contact' : isAr ? '/ar/#contact' : '/#contact';

  const links = isAr
    ? [
        { key: 'work', href: workHref, label: 'الأعمال' },
        { key: 'expertise', href: expHref, label: 'الخبرات' },
        { key: 'writing', href: blogHref, label: 'المقالات' },
        { key: 'contact', href: contactHref, label: 'تواصل' },
      ]
    : [
        { key: 'work', href: workHref, label: 'Work' },
        { key: 'expertise', href: expHref, label: 'Expertise' },
        { key: 'writing', href: blogHref, label: 'Writing' },
        { key: 'contact', href: contactHref, label: 'Contact' },
      ];

  const isLinkActive = (key: string) => {
    if (isHome) {
      if (key === 'work') return activeHash === '#projects';
      if (key === 'expertise') return activeHash === '#expertise';
      if (key === 'contact') return activeHash === '#contact';
      return false;
    }
    if (key === 'work') return pathname.includes('/project');
    if (key === 'writing') return pathname.includes('/blog');
    return false;
  };

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-md transition-colors"
        style={{ backgroundColor: 'var(--nav-bg)', borderColor: 'var(--line)' }}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-[1200px] items-center justify-between gap-6 px-6">
          <Link
            href={homeHref}
            className="font-display text-[16px] font-bold tracking-tight transition-opacity hover:opacity-70"
            style={{ color: 'var(--ink)' }}
          >
            {isAr ? 'أحمد حمدي' : 'Ahmed Hamdy'}
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label={isAr ? 'التنقل' : 'Navigation'}>
            {links.map((item) => {
              const active = isLinkActive(item.key);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative py-1 text-[14px] font-medium transition-colors hover:text-[var(--ink)]"
                  style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="navActiveDot"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px]"
                      style={{ backgroundColor: 'var(--ink)' }}
                    />
                  )}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="cursor-pointer py-1 text-[14px] font-medium transition-colors hover:text-[var(--ink)]"
              style={{ color: 'var(--muted)' }}
            >
              {isAr ? 'السيرة الذاتية' : 'Resume'}
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBlueprint((v) => !v)}
              title={isAr ? 'معاينة الشبكة الهندسية' : 'Toggle Architectural Blueprint Grid'}
              aria-label={isAr ? 'معاينة الشبكة الهندسية' : 'Toggle architectural blueprint grid'}
              aria-pressed={blueprint}
              className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[var(--bg-subtle)] sm:inline-flex"
              style={{
                color: blueprint ? 'var(--accent)' : 'var(--muted)',
                backgroundColor: blueprint ? 'rgba(37, 99, 235, 0.12)' : 'transparent',
              }}
            >
              <Grid3X3 className="h-4 w-4" />
            </button>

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
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[var(--bg-subtle)]"
              style={{ color: 'var(--ink-2)' }}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              href={switchHref}
              hrefLang={isAr ? 'en' : 'ar'}
              className="px-1.5 text-[13px] font-semibold transition-colors hover:text-[var(--ink)]"
              style={{ color: 'var(--muted)' }}
            >
              {isAr ? 'EN' : 'عربي'}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={isAr ? 'القائمة' : 'Menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full md:hidden"
              style={{ color: 'var(--ink)' }}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress */}
        <motion.div
          style={{
            scaleX,
            transformOrigin: isAr ? '100% 50%' : '0% 50%',
            backgroundColor: 'var(--ink)',
          }}
          className="h-[1.5px] w-full opacity-35"
        />

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t md:hidden"
              style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
            >
              <div className="flex flex-col px-6 py-4">
                {links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="border-b py-3.5 text-[16px] font-medium"
                    style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setResumeOpen(true);
                  }}
                  className="cursor-pointer py-3.5 text-start text-[16px] font-medium"
                  style={{ color: 'var(--ink)' }}
                >
                  {isAr ? 'السيرة الذاتية (PDF)' : 'Resume (PDF)'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <BlueprintOverlay active={blueprint} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} locale={locale} />
    </>
  );
}
