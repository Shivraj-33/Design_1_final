import { type ReactNode } from 'react';
import { motion } from 'motion/react';
import { EASE_EDITORIAL, viewportOnce } from '../utils/motion';

interface EditorialMaskRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function EditorialMaskReveal({
  children,
  delay = 0,
  className = '',
}: EditorialMaskRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, clipPath: 'inset(0 0 16% 0)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
      viewport={viewportOnce}
      transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RuleRevealProps {
  className?: string;
  tone?: 'moss' | 'forest' | 'light' | 'lime';
  delay?: number;
}

export function RuleReveal({
  className = '',
  tone = 'moss',
  delay = 0.08,
}: RuleRevealProps) {
  const bgClass =
    tone === 'lime' || tone === 'light'
      ? 'bg-gradient-to-r from-[#BFE84C] via-[#D3F472]/45 to-transparent'
      : tone === 'moss'
      ? 'bg-gradient-to-r from-[#2C6214] via-[#BFE84C]/65 to-transparent'
      : 'bg-gradient-to-r from-[#0D221B]/30 via-[#0D221B]/10 to-transparent';

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.45 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
      className={`h-px w-full origin-left ${bgClass} ${className}`}
    />
  );
}

interface SectionKickerProps {
  index: string;
  label: string;
  tone?: 'light' | 'dark';
}

export function SectionKicker({ index, label, tone = 'light' }: SectionKickerProps) {
  const isDark = tone === 'dark';
  return (
    <div className="flex items-center gap-3">
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
        className={`h-px w-7 origin-left ${isDark ? 'bg-[#BFE84C]' : 'bg-[#2C6214]'}`}
      />
      <p
        className={`font-mono text-xs tracking-[0.16em] ${
          isDark ? 'text-[#D3F472]' : 'text-[#2C6214]'
        }`}
      >
        <span className="tabular-nums">{index}</span>
        <span className="mx-1.5 opacity-60">{' · '}</span>
        <span>{label}</span>
      </p>
    </div>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}
