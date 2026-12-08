'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { SITE, type Locale } from '@/data/site';
import { EASE_OUT } from './MotionPrimitives';

export function HeroSection({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const [copied, setCopied] = useState(false);
  const [cairoTime, setCairoTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Africa/Cairo',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setCairoTime(formatted);
      } catch {
        setCairoTime('UTC+2');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <section className="relative pt-14 pb-16 md:pt-20 md:pb-24">
      <div className="mx-auto w-full max-w-[1160px] px-5">
        <div className="grid items-center gap-12 lg:grid-cols-[1.22fr_0.78fr] lg:gap-14">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <div
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-[13px] font-semibold shadow-xs"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--line-strong)',
                color: 'var(--ink-2)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>
                {isAr
                  ? 'متاح للتوظيف (دوام كامل / عن بُعد) ومشاريع العمل الحر المختارة'
                  : 'Available for Full-Time / Remote Roles & Select Freelance Builds'}
              </span>
            </div>

            <h1
              className={`mb-5 font-extrabold tracking-tight ${
                isAr
                  ? 'text-[34px] leading-[1.22] sm:text-[44px] lg:text-[52px]'
                  : 'text-[38px] leading-[1.06] tracking-[-0.04em] sm:text-[50px] lg:text-[58px]'
              }`}
              style={{ color: 'var(--ink)' }}
            >
              {isAr ? (
                <>
                  مهندس ووردبريس وواجهات أمامية أصمم مواقع ومتاجر{' '}
                  <span style={{ color: 'var(--accent)' }}>بمعيار شركات وسرعة فائقة.</span>
                </>
              ) : (
                <>
                  WordPress &amp; Frontend Engineer Building{' '}
                  <span style={{ color: 'var(--accent)' }}>Sub-Second Web Products.</span>
                </>
              )}
            </h1>

            <p
              className="mb-8 max-w-[600px] text-[16.5px] leading-[1.7] sm:text-[18px]"
              style={{ color: 'var(--muted)' }}
            >
              {isAr
                ? 'أحمد حمدي — أجمع بين هندسة الواجهات الحديثة (React / Next.js) والتمكن العملي في ووردبريس وووكومرس لبناء مواقع سريعة وموثوقة تصل إلى 99/100 على PageSpeed.'
                : 'I’m Ahmed Hamdy. I bridge modern frontend engineering (React, Next.js, TypeScript) with deep WordPress & WooCommerce mastery — shipping clean, 95–99 PageSpeed web products for companies and brands.'}
            </p>

            <div className="mb-8 flex flex-wrap items-center gap-3">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold transition-all hover:-translate-y-0.5 hover:shadow-lg"
                style={{ backgroundColor: 'var(--accent)', color: '#ffffff' }}
              >
                <span>{isAr ? 'ابدأ مشروعاً أو ناقش فرصة عمل' : 'Hire Me / Start a Project'}</span>
                <Arrow className="h-4 w-4" />
              </Link>

              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-[15px] font-bold transition-all hover:-translate-y-0.5 hover:border-[var(--ink)]"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--line-strong)',
                  color: 'var(--ink)',
                }}
              >
                <span>{isAr ? 'استعرض الأعمال الحية' : 'Explore Live Work'}</span>
              </Link>
            </div>

            {/* Recruiter & Client Quick Bar */}
            <div
              className="flex flex-wrap items-center gap-2.5 border-t pt-6"
              style={{ borderColor: 'var(--line)' }}
            >
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors hover:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--line-strong)',
                  color: 'var(--ink-2)',
                }}
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span dir="ltr" className="font-mono text-[12.5px]">
                  {copied ? (isAr ? 'تم نسخ البريد!' : 'Email Copied!') : SITE.email}
                </span>
              </button>

              <a
                href="https://github.com/Ahmedhamdy009"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--line)',
                  color: 'var(--muted)',
                }}
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/ahmed-hamdy-b1620a392"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--line)',
                  color: 'var(--muted)',
                }}
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>

              <a
                href={SITE.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors hover:border-emerald-500 hover:text-emerald-600"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--line)',
                  color: 'var(--muted)',
                }}
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-500" />
                <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Executive Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT }}
            className="rounded-[26px] border p-6 shadow-md"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--line-strong)',
            }}
          >
            <div className="mb-5 flex items-center gap-4">
              <img
                src={SITE.portrait}
                alt={isAr ? 'أحمد حمدي — مطور ووردبريس وواجهات أمامية' : 'Ahmed Hamdy — WordPress & Frontend Engineer'}
                className="h-20 w-20 rounded-2xl border object-cover"
                style={{ borderColor: 'var(--line-strong)' }}
              />
              <div>
                <h2 className="text-[20px] font-extrabold" style={{ color: 'var(--ink)' }}>
                  {isAr ? 'أحمد حمدي' : 'Ahmed Hamdy'}
                </h2>
                <p className="text-[13.5px] font-semibold" style={{ color: 'var(--accent)' }}>
                  {isAr ? 'مهندس ووردبريس وواجهات أمامية' : 'WordPress & Frontend Engineer'}
                </p>
                <div
                  className="mt-1 flex items-center gap-1.5 text-[12.5px] font-medium"
                  style={{ color: 'var(--muted)' }}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{isAr ? 'مصر · عمل عن بُعد عالمياً' : 'Egypt · Remote Worldwide'}</span>
                  {cairoTime && (
                    <span dir="ltr" className="font-mono text-[11.5px] opacity-80">
                      · {cairoTime}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div
              className="mb-5 grid grid-cols-2 gap-2.5 rounded-2xl border p-3.5"
              style={{
                backgroundColor: 'var(--surface-subtle)',
                borderColor: 'var(--line)',
              }}
            >
              <div>
                <div className="font-mono text-[22px] font-extrabold" style={{ color: 'var(--ink)' }}>
                  99/100
                </div>
                <div className="text-[12px] font-medium" style={{ color: 'var(--muted)' }}>
                  {isAr ? 'تقييم سرعة PageSpeed' : 'PageSpeed Benchmark'}
                </div>
              </div>
              <div className="border-s ps-3" style={{ borderColor: 'var(--line)' }}>
                <div className="font-mono text-[22px] font-extrabold" style={{ color: 'var(--ink)' }}>
                  15+
                </div>
                <div className="text-[12px] font-medium" style={{ color: 'var(--muted)' }}>
                  {isAr ? 'موقع ومتجر منجز' : 'Shipped Sites & Stores'}
                </div>
              </div>
            </div>

            <div className="mb-5">
              <div
                className="mb-2.5 flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--muted-2)' }}
              >
                <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span>{isAr ? 'التخصص الأساسي' : 'Core Focus'}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['WordPress Core', 'WooCommerce', 'React / Next.js', 'TypeScript', 'Core Web Vitals', 'EN / AR RTL'].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-full border px-2.5 py-1 text-[12px] font-semibold"
                      style={{
                        backgroundColor: 'var(--bg-alt)',
                        borderColor: 'var(--line)',
                        color: 'var(--ink-2)',
                      }}
                    >
                      {chip}
                    </span>
                  ),
                )}
              </div>
            </div>

            <a
              href="https://ecommercer-site.wasmer.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border px-4 py-3 text-[13.5px] font-bold transition-colors hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--surface-subtle)',
                borderColor: 'var(--line)',
                color: 'var(--ink)',
              }}
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--muted-2)' }}>
                  {isAr ? 'أحدث مشروع مميز' : 'Latest Flagship Build'}
                </div>
                <div>{isAr ? 'ون شوب — متجر ووكومرس (0.9s)' : 'One-Shop — WooCommerce (0.9s)'}</div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
