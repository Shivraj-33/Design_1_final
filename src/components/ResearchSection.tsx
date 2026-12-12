import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { profileData } from '../data/profile';
import { EASE_EDITORIAL } from '../utils/motion';

export function ResearchSection() {
  const domains = profileData.researchDomains;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDomain = domains[activeIndex] ?? domains[0];

  return (
    <div className="grid grid-cols-1 border border-[#0D221B]/15 bg-white lg:grid-cols-12">
      {/* Left Interactive Domain Selector */}
      <div
        role="tablist"
        aria-label="Research Domains"
        className="divide-y divide-[#0D221B]/12 border-b border-[#0D221B]/15 lg:col-span-5 lg:border-b-0 lg:border-r"
      >
        {domains.map((domain, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`research-panel-${domain.id}`}
              id={`research-tab-${domain.id}`}
              onClick={() => setActiveIndex(index)}
              className={`relative group flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0D221B] ${
                isActive
                  ? 'bg-[#0D221B] text-[#F7F8F6]'
                  : 'bg-[#F2F4F0] text-[#0D221B] hover:bg-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="research-domain-active-bar"
                  aria-hidden="true"
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#BFE84C]"
                />
              )}
              <div>
                <span
                  className={`block font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums ${
                    isActive ? 'text-[#D3F472]' : 'text-[#4C5A54]'
                  }`}
                >
                  0{index + 1}. Domain
                </span>
                <span className="mt-1.5 block font-serif text-xl font-semibold leading-snug">
                  {domain.title}
                </span>
              </div>
              <span
                aria-hidden="true"
                className={`mt-1 font-mono text-xs transition-transform ${
                  isActive
                    ? 'text-[#BFE84C] translate-x-0.5'
                    : 'text-[#4C5A54] group-hover:translate-x-0.5'
                }`}
              >
                &rarr;
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Editorial Detail Dossier Panel */}
      <div
        role="tabpanel"
        id={`research-panel-${activeDomain.id}`}
        aria-labelledby={`research-tab-${activeDomain.id}`}
        className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDomain.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="flex flex-1 flex-col justify-between"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2C6214] tabular-nums">
                0{activeIndex + 1}. Active Inquiry Portfolio
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#0D221B]">
                {activeDomain.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#111916]/90">
                {activeDomain.summary}
              </p>

              <dl className="mt-7 space-y-5 border-t border-[#0D221B]/12 pt-6 text-sm">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#4C5A54]">
                    Empirical &amp; Analytical Methodology
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-[#111916]/85">
                    {activeDomain.methodology}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#4C5A54]">
                    Representative Scholarship
                  </dt>
                  <dd className="mt-1.5 font-serif text-base italic text-[#0D221B]">
                    {activeDomain.representativeWork}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-[#0D221B]/12 pt-4">
              <p className="text-xs font-mono text-[#2C6214]">
                {activeDomain.focusAreas.join(' · ')}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
