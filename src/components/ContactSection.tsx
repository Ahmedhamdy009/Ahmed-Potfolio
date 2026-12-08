'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { SITE, type Locale } from '@/data/site';
import { FadeUp } from './MotionPrimitives';

export function ContactSection({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const [intent, setIntent] = useState<'role' | 'project'>('project');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const intentText =
    intent === 'role'
      ? isAr
        ? 'فرصة عمل / توظيف'
        : 'Full-Time / Remote Role'
      : isAr
        ? 'مشروع موقع أو متجر'
        : 'New Web / WooCommerce Project';

  const buildMsg = () => {
    if (isAr) {
      return [
        'مرحباً أحمد،',
        `• الموضوع: ${intentText}`,
        name.trim() ? `• الاسم: ${name.trim()}` : '',
        note.trim() ? `• التفاصيل: ${note.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }
    return [
      'Hello Ahmed,',
      `• Inquiry: ${intentText}`,
      name.trim() ? `• Name: ${name.trim()}` : '',
      note.trim() ? `• Message: ${note.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const openWhatsApp = () => {
    window.open(`${SITE.whatsappBase}?text=${encodeURIComponent(buildMsg())}`, '_blank', 'noopener,noreferrer');
  };

  const openEmail = () => {
    const subj = isAr ? `${intentText} — أحمد حمدي` : `${intentText} — Ahmed Hamdy`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(buildMsg())}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section id="contact" className="border-t py-24 md:py-32" style={{ borderColor: 'var(--line)' }}>
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* Left: Monumental Direct Invitation */}
          <FadeUp>
            <span className="mb-3 block font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
              {isAr ? '04 / التواصل' : '04 / Contact'}
            </span>
            <h2
              className="font-display mb-6 text-[36px] font-bold leading-[1.08] tracking-tight sm:text-[52px]"
              style={{ color: 'var(--ink)' }}
            >
              {isAr ? 'لنتحدث عن مشروعك أو فريقك.' : 'Let’s work together.'}
            </h2>
            <p className="mb-10 max-w-[460px] text-[16px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              {isAr
                ? 'متاح للتحدث حول فرص التوظيف مع الشركات أو بناء وتطوير موقعك القادم. تواصل مباشرة عبر البريد أو واتساب.'
                : 'Open to full-time engineering roles and select WordPress, WooCommerce, and frontend builds. Reach out directly.'}
            </p>

            {/* Clean Direct Channels List */}
            <div className="divide-y border-t" style={{ borderColor: 'var(--line)' }}>
              <div
                className="flex flex-wrap items-center justify-between gap-3 py-4"
                style={{ borderColor: 'var(--line)' }}
              >
                <a
                  href={`mailto:${SITE.email}`}
                  dir="ltr"
                  className="font-display text-[19px] font-semibold transition-opacity hover:opacity-70 sm:text-[22px]"
                  style={{ color: 'var(--ink)' }}
                >
                  {SITE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--muted)' }}
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={SITE.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 transition-opacity hover:opacity-70"
                style={{ borderColor: 'var(--line)' }}
              >
                <span dir="ltr" className="font-mono text-[16px] font-medium" style={{ color: 'var(--ink)' }}>
                  {SITE.phoneDisplay}
                </span>
                <span className="inline-flex items-center gap-1 text-[13.5px] font-medium" style={{ color: 'var(--muted)' }}>
                  <span>{isAr ? 'واتساب مباشر' : 'WhatsApp'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>

              <div className="flex flex-wrap gap-6 py-4 text-[14px] font-medium" style={{ color: 'var(--muted)' }}>
                <a
                  href="https://www.linkedin.com/in/ahmed-hamdy-b1620a392"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://github.com/Ahmedhamdy009"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </FadeUp>

          {/* Right: Clean Airy Hairline Form (Zero Heavy Box) */}
          <FadeUp delay={0.08} className="lg:pt-10">
            <div className="mb-8 flex gap-6 border-b" style={{ borderColor: 'var(--line)' }}>
              {[
                { key: 'project' as const, label: isAr ? 'مشروع جديد' : 'New project' },
                { key: 'role' as const, label: isAr ? 'فرصة توظيف' : 'Hiring / Role' },
              ].map((t) => {
                const active = intent === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setIntent(t.key)}
                    className="cursor-pointer border-b-2 pb-3 text-[14.5px] font-semibold transition-colors"
                    style={{
                      borderColor: active ? 'var(--ink)' : 'transparent',
                      color: active ? 'var(--ink)' : 'var(--muted)',
                    }}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-6">
              <div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isAr ? 'الاسم أو الشركة' : 'Your name or company'}
                  className="w-full border-b bg-transparent py-3 text-[15.5px] outline-none transition-colors focus:border-[var(--ink)]"
                  style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                />
              </div>

              <div>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={
                    isAr
                      ? 'اكتب تفاصيل مختصرة عن المشروع أو الوظيفة...'
                      : 'Tell me briefly about your project, timeline, or role...'
                  }
                  className="w-full resize-none border-b bg-transparent py-3 text-[15.5px] outline-none transition-colors focus:border-[var(--ink)]"
                  style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={openWhatsApp}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold transition-opacity hover:opacity-85"
                  style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                >
                  <span>{isAr ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}</span>
                  <Arrow className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={openEmail}
                  className="cursor-pointer text-[14px] font-semibold transition-opacity hover:opacity-70"
                  style={{ color: 'var(--muted)' }}
                >
                  {isAr ? 'أو إرسال بالبريد الإلكتروني' : 'or send via email'}
                </button>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
