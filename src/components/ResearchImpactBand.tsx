import { motion } from 'motion/react';
import { profileData } from '../data/profile';
import { AnimatedCounter } from './AnimatedCounter';
import { EASE_EDITORIAL, viewportOnce } from '../utils/motion';
import { SectionKicker } from './Reveal';

export function ResearchImpactBand() {
  return (
    <section
      id="impact"
      aria-label="Research and Institutional Impact"
      className="relative border-y border-[#BFE84C]/25 bg-[#081712] py-16 text-[#F7F8F6] sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grain opacity-35"
      />
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="mb-12 flex flex-col gap-4 border-b border-[#F7F8F6]/15 pb-7 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <SectionKicker index="04" label="Quantitative Record" tone="dark" />
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#F7F8F6]">
              Scholarly &amp; Institutional{' '}
              <span className="italic font-normal text-[#D3F472]">Impact</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#F7F8F6]/75">
            Cumulative academic metrics spanning university governance, doctoral supervision,
            and peer-reviewed commerce and finance publishing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 divide-y divide-[#F7F8F6]/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {profileData.impactMetrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.4, delay: idx * 0.07, ease: EASE_EDITORIAL }}
              className={`group relative py-6 sm:px-7 ${idx === 0 ? 'lg:pl-0' : ''} ${
                idx === profileData.impactMetrics.length - 1 ? 'lg:pr-0' : ''
              }`}
            >
              <p className="font-serif text-5xl font-semibold text-[#BFE84C] tabular-nums leading-none">
                <AnimatedCounter value={metric.value} />
              </p>
              <p className="mt-4 text-sm font-medium text-[#F7F8F6]">{metric.label}</p>
              <p className="mt-1 font-mono text-xs text-[#F7F8F6]/65">{metric.context}</p>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#BFE84C] transition-all duration-300 group-hover:w-full"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
