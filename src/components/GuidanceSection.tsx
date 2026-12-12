import { motion } from 'motion/react';
import { phdGuidanceRecords } from '../data/experience';
import { EASE_EDITORIAL, viewportOnce } from '../utils/motion';

interface GuidanceSectionProps {
  variant?: 'light' | 'dark';
}

export function GuidanceSection({ variant = 'light' }: GuidanceSectionProps) {
  const completed = phdGuidanceRecords.filter((item) => item.status === 'Completed');
  const ongoing = phdGuidanceRecords.filter((item) => item.status === 'Ongoing');
  const isDark = variant === 'dark';

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className={`relative border p-6 sm:p-8 ${
          isDark
            ? 'border-[#F7F8F6]/15 bg-[#081712] text-[#F7F8F6]'
            : 'border-[#0D221B]/15 bg-[#0D221B] text-[#F7F8F6]'
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#BFE84C] via-[#D3F472]/40 to-transparent"
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#D3F472]">
              Faculty of Commerce &amp; Management · Approved Ph.D. Guide
            </p>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold">
              Doctoral Research Supervision &amp; Mentorship
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F7F8F6]/80 max-w-2xl">
              Supervising doctoral dissertations across Banking &amp; Finance, Accountancy,
              Financial Management, and Foreign Trade, fostering rigorous empirical inquiry and
              peer-reviewed scholarly publishing.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="font-mono text-xs uppercase tracking-wider text-[#BFE84C]">
              Authorized Domains
            </p>
            <p className="mt-1.5 text-sm text-[#F7F8F6]/90">
              Banking &amp; Finance · Accountancy · Financial Management · Foreign Trade
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Completed Supervision */}
        <section aria-labelledby="completed-guidance-heading">
          <div
            className={`flex items-baseline justify-between border-b pb-3 ${
              isDark ? 'border-[#F7F8F6]/20' : 'border-[#0D221B]/15'
            }`}
          >
            <h4
              id="completed-guidance-heading"
              className={`font-serif text-xl sm:text-2xl font-semibold ${
                isDark ? 'text-[#F7F8F6]' : 'text-[#0D221B]'
              }`}
            >
              Completed Ph.D. Guidance
            </h4>
            <span
              className={`font-mono text-xs tabular-nums ${
                isDark ? 'text-[#D3F472]' : 'text-[#2C6214]'
              }`}
            >
              {completed.length} Awarded
            </span>
          </div>

          <div
            className={`mt-4 divide-y border-b ${
              isDark
                ? 'divide-[#F7F8F6]/12 border-[#F7F8F6]/12'
                : 'divide-[#0D221B]/12 border-[#0D221B]/12 bg-white border-x'
            }`}
          >
            {completed.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                className={`group relative transition-colors ${
                  isDark ? 'py-5 hover:bg-[#0D221B]/30' : 'p-5 sm:p-6 hover:bg-[#F2F4F0]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#2C6214] transition-all duration-300 group-hover:w-full"
                />
                <p
                  className={`text-xs font-mono tabular-nums ${
                    isDark ? 'text-[#D3F472]' : 'text-[#2C6214]'
                  }`}
                >
                  Completed · {item.researchArea} · {item.yearOrStage}
                </p>
                <h5
                  className={`mt-2 font-serif text-xl font-semibold transition-colors ${
                    isDark
                      ? 'text-[#F7F8F6] group-hover:text-[#D3F472]'
                      : 'text-[#0D221B] group-hover:text-[#2C6214]'
                  }`}
                >
                  {item.topic}
                </h5>
                <p
                  className={`mt-2 text-xs ${
                    isDark ? 'text-[#F7F8F6]/75' : 'text-[#4C5A54]'
                  }`}
                >
                  {item.scholarName} · {item.university}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Ongoing Supervision */}
        <section aria-labelledby="ongoing-guidance-heading">
          <div
            className={`flex items-baseline justify-between border-b pb-3 ${
              isDark ? 'border-[#F7F8F6]/20' : 'border-[#0D221B]/15'
            }`}
          >
            <h4
              id="ongoing-guidance-heading"
              className={`font-serif text-xl sm:text-2xl font-semibold ${
                isDark ? 'text-[#F7F8F6]' : 'text-[#0D221B]'
              }`}
            >
              Ongoing Doctoral Supervision
            </h4>
            <span
              className={`font-mono text-xs tabular-nums ${
                isDark ? 'text-[#F7F8F6]/75' : 'text-[#4C5A54]'
              }`}
            >
              {ongoing.length} In Progress
            </span>
          </div>

          <div
            className={`mt-4 divide-y border-b ${
              isDark
                ? 'divide-[#F7F8F6]/12 border-[#F7F8F6]/12'
                : 'divide-[#0D221B]/12 border-[#0D221B]/12 bg-[#F2F4F0] border-x'
            }`}
          >
            {ongoing.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                className={`group relative transition-colors ${
                  isDark ? 'py-5 hover:bg-[#0D221B]/30' : 'p-5 sm:p-6 hover:bg-white'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#2C6214] transition-all duration-300 group-hover:w-full"
                />
                <p
                  className={`text-xs font-mono tabular-nums ${
                    isDark ? 'text-[#D3F472]' : 'text-[#4C5A54]'
                  }`}
                >
                  Ongoing · {item.researchArea} · {item.yearOrStage}
                </p>
                <h5
                  className={`mt-2 font-serif text-xl font-semibold transition-colors ${
                    isDark
                      ? 'text-[#F7F8F6] group-hover:text-[#D3F472]'
                      : 'text-[#0D221B] group-hover:text-[#2C6214]'
                  }`}
                >
                  {item.topic}
                </h5>
                <p
                  className={`mt-2 text-xs ${
                    isDark ? 'text-[#F7F8F6]/75' : 'text-[#4C5A54]'
                  }`}
                >
                  {item.scholarName} · {item.university}
                </p>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
