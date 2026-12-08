import Link from 'next/link';
import { PageShell } from '@/components/PageShell';

export default function NotFound() {
  return (
    <PageShell locale="en" switchHref="/ar/">
      <section className="py-28 text-center">
        <div className="mx-auto max-w-[520px] px-5">
          <span className="mb-3 block font-mono text-[13px] font-bold tracking-widest" style={{ color: 'var(--accent)' }}>
            404
          </span>
          <h1 className="mb-3 text-[36px] font-extrabold tracking-tight sm:text-[48px]" style={{ color: 'var(--ink)' }}>
            Page Not Found
          </h1>
          <p className="mb-7 text-[16px]" style={{ color: 'var(--muted)' }}>
            The page you requested doesn’t exist or has moved. Return home or explore selected projects.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="rounded-full px-6 py-3 text-[14.5px] font-bold text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              Back to Home
            </Link>
            <Link
              href="/ar/"
              className="rounded-full border px-6 py-3 text-[14.5px] font-bold"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
            >
              النسخة العربية
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
