'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%', backgroundColor: 'var(--ink)' }}
      className="fixed inset-x-0 top-[68px] z-40 h-[2px]"
    />
  );
}
