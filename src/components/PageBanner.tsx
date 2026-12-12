import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { EASE_EDITORIAL } from '../utils/motion';

interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
  meta?: string;
  children?: ReactNode;
}

export function PageBanner({ kicker, title, subtitle, meta, children }: PageBannerProps) {
  return (
    <section className="relative overflow-x-clip border-b border-[#BFE84C]/25 bg-gradient-to-br from-[#081712] via-[#0D221B] to-[#15352B] pt-12 pb-12 text-[#F7F8F6] sm:pt-16 sm:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grain opacity-35"
      />
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#F7F8F6]/12 pb-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F7F8F6]/80 hover:text-[#D3F472] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Monograph Overview</span>
          </Link>
          {meta && (
            <p className="hidden sm:block font-mono text-xs text-[#D3F472] tabular-nums">
              {meta}
            </p>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-9">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#BFE84C]" aria-hidden="true" />
              <p className="font-mono text-xs font-medium tracking-[0.16em] uppercase text-[#D3F472]">
                {kicker}
              </p>
            </div>
            <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#F7F8F6] sm:text-5xl lg:text-[3.5rem] leading-[1.05]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F7F8F6]/80">
              {subtitle}
            </p>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            {meta && (
              <p className="sm:hidden font-mono text-xs text-[#D3F472] tabular-nums mb-3">
                {meta}
              </p>
            )}
            {children}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
