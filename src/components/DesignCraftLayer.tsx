'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

/* 1. Architectural Blueprint X-Ray Overlay (Live 12-Col Grid + Viewport HUD) */
export function BlueprintOverlay({ active }: { active: boolean }) {
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    document.documentElement.setAttribute('data-blueprint', active ? 'on' : 'off');
    if (!active) return;
    const sync = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [active]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed inset-0 z-[80]"
          aria-hidden="true"
        >
          {/* 12-Column Swiss Architectural Grid */}
          <div className="mx-auto grid h-full w-full max-w-[1200px] grid-cols-4 gap-5 px-6 sm:grid-cols-8 lg:grid-cols-12">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="h-full border-x"
                style={{
                  borderColor: 'rgba(37, 99, 235, 0.14)',
                  backgroundColor: 'rgba(37, 99, 235, 0.025)',
                }}
              />
            ))}
          </div>

          {/* Crisp Live Engineering HUD */}
          <div className="fixed bottom-5 end-5 flex items-center gap-3 rounded-full border border-blue-500/35 bg-[#0b0b0d]/90 px-4 py-1.5 font-mono text-[11.5px] text-blue-300 shadow-lg backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            <span>BLUEPRINT MODE</span>
            <span className="opacity-50">|</span>
            <span>
              {size.w} × {size.h}px
            </span>
            <span className="hidden opacity-50 sm:inline">|</span>
            <span className="hidden sm:inline">12-COL · 1200px</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* 2. Tactile Magnetic Wrapper (Subtle 6px Physical Pull on Fine Pointers) */
export function Magnetic({
  children,
  strength = 0.22,
  className = '',
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(Math.max(-10, Math.min(10, dx)));
    y.set(Math.max(-8, Math.min(8, dy)));
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* 3. Awwwards Spring Editorial Cursor Pill (Only Visible Over Artwork Targets) */
export function EditorialCursor() {
  const [label, setLabel] = useState<string>('');
  const [enabled, setEnabled] = useState(false);
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const sx = useSpring(mx, { stiffness: 450, damping: 32, mass: 0.35 });
  const sy = useSpring(my, { stiffness: 450, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX + 14);
      my.set(e.clientY + 14);
      const target = (e.target as HTMLElement | null)?.closest?.('[data-cursor-label]') as HTMLElement | null;
      setLabel(target?.getAttribute('data-cursor-label') ?? '');
    };
    const onLeaveDoc = () => setLabel('');

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeaveDoc);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeaveDoc);
    };
  }, [mx, my]);

  if (!enabled) return null;

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      animate={{ opacity: label ? 1 : 0, scale: label ? 1 : 0.82 }}
      transition={{ duration: 0.16 }}
      className="pointer-events-none fixed left-0 top-0 z-[130] rounded-full bg-[#0b0b0d] px-3.5 py-1.5 text-[12px] font-semibold tracking-tight text-white shadow-xl"
      aria-hidden="true"
    >
      {label}
    </motion.div>
  );
}
