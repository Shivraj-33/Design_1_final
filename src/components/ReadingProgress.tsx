import { motion, useScroll, useSpring } from 'motion/react';

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed left-0 right-0 top-14 lg:top-16 z-30 h-[2px] bg-[#0D221B]/10 pointer-events-none"
    >
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-[#0D221B] via-[#2C6214] to-[#BFE84C]"
        style={{ scaleX }}
      />
    </div>
  );
}
