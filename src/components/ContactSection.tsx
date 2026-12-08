'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { SITE, type Locale } from '@/data/site';
import { FadeUp } from './MotionPrimitives';

const INTENTS = {
  en: [
    { key: 'hiring', label: 'Full-Time / Remote Role' },
    { key: 'wordpress', label: 'Business Website' },
    { key: 'woocommerce', label: 'WooCommerce Store' },
    { key: 'redesign', label: 'Speed & UX Upgrade' },
    { key: 'figma', label: 'Figma to Code' },
  ],
  ar: [
    { key: 'hiring', label: 'فرصة توظيف / دوام عن بُعد' },
    { key: 'wordpress', label: 'موقع شركة / أعمال' },
    { key: 'woocommerce', label: 'متجر ووكومرس' },
    { key: 'redesign', label: 'تطوير وتسريع موقع' },
    { key: 'figma', label: 'تحويل Figma إلى كود' },
  ],
} as const;

export function ContactSection({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const [selected, setSelected] = useState<string>('hiring');
  const [name, setName] = useState('');
  const [urlOrCompany, setUrlOrCompany] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ track?: string; note?: string }>).detail;
      if (detail?.track) setSelected(detail.track);
      if (detail?.note) setNote(detail.note);
    };
    window.addEventListener('ah:pick-intent', handler);
    return () => window.removeEventListener('ah:pick-intent', handler);
  }, []);

  const intentLabel = INTENTS[locale].find((i) => i.key === selected)?.label ?? '';

  const buildBrief = () => {
    if (isAr) {
      return [
        'مرحباً أحمد، أتواصل معك عبر موقعك الشخصي:',
        `• الموضوع: ${intentLabel}`,
        name.trim() ? `• الاسم: ${name.trim()}` : '',
        urlOrCompany.trim() ? `• الشركة أو رابط الموقع: ${urlOrCompany.trim()}` : '',
        note.trim() ? `• التفاصيل: ${note.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }
    return [
      'Hello Ahmed, reaching out from your portfolio:',
      `• Inquiry Type: ${intentLabel}`,
      name.trim() ? `• Name: ${name.trim()}` : '',
      urlOrCompany.trim() ? `• Company / Website: ${urlOrCompany.trim()}` : '',
      note.trim() ? `• Details: ${note.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const sendWhatsApp = () => {
    const msg = buildBrief();
    window.open(`${SITE.whatsappBase}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    setStatus(isAr ? 'تم تجهيز رسالتك وفتح واتساب مباشرة.' : 'Opening WhatsApp with your prepared message.');
  };

  const sendEmail = () => {
    const msg = buildBrief();
    const subject = isAr ? `${intentLabel} — بورتفوليو أحمد حمدي` : `${intentLabel} — Ahmed Hamdy Portfolio`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
    setStatus(isAr ? 'تم فتح تطبيق البريد بالملخص الكامل.' : 'Opening your email app with the full summary.');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section id="contact" className="pb-24 pt-6">
      <div className="mx-auto w-full max-w-[1160px] px-5">
        <FadeUp>
          <div
            className="grid gap-10 rounded-[28px] border p-7 shadow-lg md:p-11 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--line-strong)',
            }}
          >
            {/* Left Direct Channels */}
            <div>
              <span className="mb-2.5 block text-[12px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                {isAr ? 'تواصل مباشر' : 'Get in Touch'}
              </span>
              <h2 className="mb-3 text-[28px] font-extrabold tracking-tight sm:text-[36px]" style={{ color: 'var(--ink)' }}>
                {isAr ? 'لنتحدث عن دورك القادم أو مشروعك الجديد.' : 'Let’s discuss your team or next web project.'}
              </h2>
              <p className="mb-6 text-[15.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                {isAr
                  ? 'سواء كنت تمثل شركة تبحث عن مهندس ووردبريس وواجهات أمامية، أو لديك مشروع تريد إطلاقه بأعلى جودة — أرد شخصياً خلال ساعات.'
                  : 'Hiring for a WordPress / Frontend role or planning a commercial website? Reach out directly via WhatsApp, email, or LinkedIn.'}
              </p>

              <div className="mb-6 grid gap-2.5">
                <a
                  href={SITE.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-emerald-500"
                  style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--line)' }}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/12 text-emerald-600">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-[12px]" style={{ color: 'var(--muted)' }}>
                        {isAr ? 'أسرع رد · واتساب مباشر' : 'Fastest Reply · WhatsApp'}
                      </div>
                      <div dir="ltr" className="font-mono text-[14.5px] font-bold" style={{ color: 'var(--ink)' }}>
                        {SITE.phoneDisplay}
                      </div>
                    </div>
                  </div>
                  <span className="text-[13px] font-bold text-emerald-600">↗</span>
                </a>

                <div
                  className="flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5"
                  style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--line)' }}
                >
                  <a href={`mailto:${SITE.email}`} className="flex items-center gap-3">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-xl"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-[12px]" style={{ color: 'var(--muted)' }}>
                        {isAr ? 'البريد الإلكتروني المباشر' : 'Direct Email'}
                      </div>
                      <div dir="ltr" className="font-mono text-[14px] font-bold" style={{ color: 'var(--ink)' }}>
                        {SITE.email}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-[12px] font-bold transition-colors hover:border-[var(--ink)]"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--line-strong)',
                      color: 'var(--ink-2)',
                    }}
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? (isAr ? 'نُسخ' : 'Copied') : isAr ? 'نسخ' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href="https://www.linkedin.com/in/ahmed-hamdy-b1620a392"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-bold transition-colors hover:border-[var(--accent)]"
                  style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--line)', color: 'var(--ink-2)' }}
                >
                  <Linkedin className="h-4 w-4 text-blue-600" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/Ahmedhamdy009"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-bold transition-colors hover:border-[var(--ink)]"
                  style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--line)', color: 'var(--ink-2)' }}
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Right Dual-Intent Message Composer */}
            <div>
              <label className="mb-2.5 block text-[13px] font-bold" style={{ color: 'var(--ink-2)' }}>
                {isAr ? 'سبب التواصل' : 'How can I help?'}
              </label>
              <div className="mb-5 flex flex-wrap gap-2">
                {INTENTS[locale].map((item) => {
                  const active = selected === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setSelected(item.key)}
                      className="cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-bold transition-all"
                      style={{
                        backgroundColor: active ? 'var(--ink)' : 'var(--surface-subtle)',
                        color: active ? 'var(--bg)' : 'var(--muted)',
                        borderColor: active ? 'var(--ink)' : 'var(--line-strong)',
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="mb-3 grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isAr ? 'الاسم' : 'Your Name'}
                  autoComplete="name"
                  className="w-full rounded-xl border px-4 py-3 text-[14.5px] outline-none transition-colors focus:border-[var(--accent)]"
                  style={{
                    backgroundColor: 'var(--surface-subtle)',
                    borderColor: 'var(--line-strong)',
                    color: 'var(--ink)',
                  }}
                />
                <input
                  type="text"
                  value={urlOrCompany}
                  onChange={(e) => setUrlOrCompany(e.target.value)}
                  placeholder={isAr ? 'اسم الشركة أو رابط الموقع (اختياري)' : 'Company or Website URL (optional)'}
                  className="w-full rounded-xl border px-4 py-3 text-[14.5px] outline-none transition-colors focus:border-[var(--accent)]"
                  style={{
                    backgroundColor: 'var(--surface-subtle)',
                    borderColor: 'var(--line-strong)',
                    color: 'var(--ink)',
                  }}
                />
              </div>

              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={4}
                placeholder={
                  isAr
                    ? 'اكتب نبذة مختصرة عن الوظيفة أو فكرة المشروع...'
                    : 'Share a brief overview of the role, timeline, or project goals...'
                }
                className="mb-4 w-full resize-y rounded-xl border px-4 py-3 text-[14.5px] outline-none transition-colors focus:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--surface-subtle)',
                  borderColor: 'var(--line-strong)',
                  color: 'var(--ink)',
                }}
              />

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={sendWhatsApp}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-[14.5px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-emerald-700"
                >
                  <span>{isAr ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}</span>
                  <Arrow className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={sendEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-6 py-3 text-[14.5px] font-bold transition-colors hover:border-[var(--ink)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--line-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  <span>{isAr ? 'إرسال بالبريد' : 'Send via Email'}</span>
                </button>
              </div>

              {status && (
                <p className="mt-3 text-[13.5px] font-semibold text-emerald-600" aria-live="polite">
                  {status}
                </p>
              )}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
