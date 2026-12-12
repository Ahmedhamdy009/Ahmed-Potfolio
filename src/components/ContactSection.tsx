'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, FileText, Globe2 } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { SITE, type Locale } from '@/data/site';
import { Magnetic } from './DesignCraftLayer';
import { FadeUp } from './MotionPrimitives';

export function ContactSection({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const [mode, setMode] = useState<'role' | 'project'>('role');
  const [subChoice, setSubChoice] = useState<string>(isAr ? 'دوام كامل عن بُعد' : 'Full-Time Remote');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const refId = params.get('ref');
      if (refId) {
        const matched = PROJECTS.find((p) => p.id === refId);
        const friendly = matched ? matched[locale].shortName : refId;
        setMode('project');
        setSubChoice(isAr ? 'موقع شركة مخصص' : 'Custom Website');
        setNote(
          isAr
            ? `أرغب في بناء مشروع بمستوى أو مشابه لـ: ${friendly}`
            : `Interested in a build similar to: ${friendly}`,
        );
      }
    } catch {}

    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ mode?: 'role' | 'project'; note?: string }>).detail;
      if (detail?.mode === 'project') {
        setMode('project');
        setSubChoice(isAr ? 'موقع شركة مخصص' : 'Custom Website');
      } else if (detail?.mode === 'role') {
        setMode('role');
        setSubChoice(isAr ? 'دوام كامل عن بُعد' : 'Full-Time Remote');
      }
      if (detail?.note) setNote(detail.note);
    };
    window.addEventListener('ah:pick-intent', handler);
    return () => window.removeEventListener('ah:pick-intent', handler);
  }, [isAr, locale]);

  const roleChoices = isAr
    ? ['دوام كامل عن بُعد', 'عقد وكالة / شركة', 'مقابلة تقنية']
    : ['Full-Time Remote', 'Agency Contract', 'Technical Interview'];
  const projectChoices = isAr
    ? ['موقع شركة مخصص', 'متجر ووكومرس', 'تطوير واجهة وأداء']
    : ['Custom Website', 'WooCommerce Store', 'Frontend & Speed Upgrade'];

  const activeChoices = mode === 'role' ? roleChoices : projectChoices;

  const switchMode = (next: 'role' | 'project') => {
    setMode(next);
    setSubChoice(next === 'role' ? roleChoices[0] : projectChoices[0]);
  };

  const buildMsg = () => {
    const label = mode === 'role' ? (isAr ? 'فرصة توظيف' : 'Hiring / Role') : isAr ? 'مشروع جديد' : 'New Project';
    if (isAr) {
      return [
        'مرحباً أحمد،',
        `• المسار: ${label} (${subChoice})`,
        name.trim() ? `• الاسم / الشركة: ${name.trim()}` : '',
        note.trim() ? `• التفاصيل: ${note.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }
    return [
      'Hello Ahmed,',
      `• Track: ${label} (${subChoice})`,
      name.trim() ? `• Name / Company: ${name.trim()}` : '',
      note.trim() ? `• Details: ${note.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const openWhatsApp = () => {
    window.open(`${SITE.whatsappBase}?text=${encodeURIComponent(buildMsg())}`, '_blank', 'noopener,noreferrer');
    setFeedback(isAr ? 'تم فتح واتساب برسالتك الجاهزة.' : 'Opening WhatsApp with your prepared message.');
  };

  const openEmail = () => {
    const subj = isAr ? `${subChoice} — أحمد حمدي` : `${subChoice} — Ahmed Hamdy`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(buildMsg())}`;
    setFeedback(isAr ? 'تم تجهيز البريد الإلكتروني بالملخص الكامل.' : 'Opening your email app with the full summary.');
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildMsg());
      setCopiedBrief(true);
      setFeedback(isAr ? 'تم نسخ ملخص الرسالة — الصقه في أي مكان.' : 'Copied your formatted brief to clipboard.');
      setTimeout(() => setCopiedBrief(false), 2200);
    } catch {}
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const openResume = () => window.dispatchEvent(new CustomEvent('ah:open-resume'));

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="grid gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
          {/* Left: Direct Channels & Timezone Overlap */}
          <FadeUp>
            <span className="mb-3 block font-mono text-[12px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
              {isAr ? '03 / التواصل والتوظيف' : '03 / Contact & Hiring'}
            </span>
            <h2
              className="font-display mb-6 text-[36px] font-bold leading-[1.06] tracking-tight sm:text-[54px]"
              style={{ color: 'var(--ink)' }}
            >
              {isAr ? 'لنتحدث عن دورك القادم أو مشروعك.' : 'Let’s build something sharp.'}
            </h2>
            <p className="mb-8 max-w-[460px] text-[16px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              {isAr
                ? 'سواء كنت تمثل شركة تقنية أو وكالة أو مشروعاً خاصاً — اختر المسار المناسب أو تواصل مباشرة.'
                : 'Hiring for a Frontend / WordPress engineer or launching a commercial build? Pick a track or reach out directly.'}
            </p>

            {/* Timezone Overlap Note for Remote Companies */}
            <div
              className="mb-8 flex items-center gap-2.5 text-[13.5px]"
              style={{ color: 'var(--muted)' }}
            >
              <Globe2 className="h-4 w-4 shrink-0" style={{ color: 'var(--ink)' }} />
              <span>
                {isAr
                  ? 'توقيت القاهرة (UTC+2) — تداخل مباشر مع فرق الخليج وأوروبا وبريطانيا وشرق أمريكا'
                  : 'Cairo (UTC+2) — Full daily overlap with Gulf, EU, UK & US East teams'}
              </span>
            </div>

            <div className="divide-y border-t" style={{ borderColor: 'var(--line)' }}>
              <div className="flex flex-wrap items-center justify-between gap-3 py-4" style={{ borderColor: 'var(--line)' }}>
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

              <div className="flex flex-wrap items-center gap-6 py-4 text-[14px] font-medium" style={{ color: 'var(--muted)' }}>
                <button
                  type="button"
                  onClick={openResume}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-semibold transition-opacity hover:opacity-70"
                  style={{ color: 'var(--ink)' }}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>{isAr ? 'السيرة الذاتية (PDF)' : 'Resume (PDF)'}</span>
                </button>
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

          {/* Right: Dual-Track Concierge (Company Role vs Client Build) */}
          <FadeUp delay={0.08} className="lg:pt-10">
            <div className="mb-6 flex gap-8 border-b" style={{ borderColor: 'var(--line)' }}>
              {[
                { key: 'role' as const, label: isAr ? 'فرصة توظيف / شركة' : 'Hiring / Company Role' },
                { key: 'project' as const, label: isAr ? 'مشروع جديد' : 'Client Project' },
              ].map((t) => {
                const active = mode === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => switchMode(t.key)}
                    className="cursor-pointer border-b-2 pb-3 text-[15px] font-semibold transition-colors"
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

            {/* Quiet Inline Scope Selector */}
            <div className="mb-7 flex flex-wrap gap-5 text-[13.5px]">
              {activeChoices.map((c) => {
                const active = subChoice === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSubChoice(c)}
                    className="cursor-pointer font-medium transition-colors"
                    style={{
                      color: active ? 'var(--ink)' : 'var(--muted-2)',
                      textDecoration: active ? 'underline' : 'none',
                      textUnderlineOffset: '6px',
                    }}
                  >
                    {c}
                  </button>
                );
              })}
            </div>

            <div className="space-y-6">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-label={
                  mode === 'role'
                    ? isAr
                      ? 'الاسم واسم الشركة'
                      : 'Your name and company'
                    : isAr
                      ? 'الاسم أو رابط الموقع الحالي'
                      : 'Your name or current website URL'
                }
                placeholder={
                  mode === 'role'
                    ? isAr
                      ? 'الاسم واسم الشركة'
                      : 'Your name & company'
                    : isAr
                      ? 'الاسم أو رابط الموقع الحالي'
                      : 'Your name or current website URL'
                }
                className="w-full border-b bg-transparent py-3 text-[15.5px] outline-none transition-colors focus:border-[var(--ink)]"
                style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
              />

              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                aria-label={
                  mode === 'role'
                    ? isAr
                      ? 'تفاصيل الوظيفة أو المقابلة'
                      : 'Role details, tech stack, or availability'
                    : isAr
                      ? 'تفاصيل المشروع والهدف المطلوب'
                      : 'Project goals, scope, or timeline'
                }
                placeholder={
                  mode === 'role'
                    ? isAr
                      ? 'نبذة عن الدور الوظيفي أو الفريق أو موعد المقابلة...'
                      : 'Share role details, tech stack, or interview availability...'
                    : isAr
                      ? 'اكتب تفاصيل مختصرة عن المشروع والهدف المطلوب...'
                      : 'Tell me briefly about your goals, scope, or timeline...'
                }
                className="w-full resize-none border-b bg-transparent py-3 text-[15.5px] outline-none transition-colors focus:border-[var(--ink)]"
                style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
              />

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Magnetic>
                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold transition-opacity hover:opacity-85"
                    style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                  >
                    <span>{isAr ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}</span>
                    <Arrow className="h-4 w-4" />
                  </button>
                </Magnetic>

                <button
                  type="button"
                  onClick={openEmail}
                  className="cursor-pointer text-[14px] font-semibold transition-opacity hover:opacity-70"
                  style={{ color: 'var(--muted)' }}
                >
                  {isAr ? 'أو إرسال بالبريد الإلكتروني' : 'or send via email'}
                </button>

                <button
                  type="button"
                  onClick={copyBrief}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-medium transition-colors hover:text-[var(--ink)]"
                  style={{ color: 'var(--muted-2)' }}
                >
                  {copiedBrief ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedBrief ? (isAr ? 'نُسخت الرسالة' : 'Brief copied') : isAr ? 'نسخ الرسالة' : 'Copy message'}</span>
                </button>
              </div>
              {feedback && (
                <p className="pt-1 text-[13px] font-medium text-emerald-600" aria-live="polite">
                  {feedback}
                </p>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
