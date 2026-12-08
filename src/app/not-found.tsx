import Link from 'next/link';
import { PageShell } from '@/components/PageShell';

export default function NotFound() {
  return (
    <PageShell locale="en" switchHref="/ar/">
      <section className="py-32 text-center">
        <div className="mx-auto max-w-[500px] px-6">
          <span className="mb-3 block font-mono text-[12px] tracking-widest" style={{ color: 'var(--muted)' }}>
            404
          </span>
          <h1 className="font-display mb-4 text-[36px] font-bold tracking-tight sm:text-[48px]" style={{ color: 'var(--ink)' }}>
            Page not found.
          </h1>
          <p className="mb-8 text-[15.5px]" style={{ color: 'var(--muted)' }}>
            The page you requested doesn’t exist or has moved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-[14px] font-semibold">
            <Link
              href="/"
              className="rounded-full px-6 py-2.5"
              style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
            >
              Back home
            </Link>
            <Link href="/ar/" className="py-2.5" style={{ color: 'var(--muted)' }}>
              النسخة العربية
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
