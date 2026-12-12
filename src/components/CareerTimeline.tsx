import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { leadershipExperience } from '../data/experience';
import { EASE_EDITORIAL } from '../utils/motion';

interface CareerTimelineProps {
  variant?: 'light' | 'dark';
}

export function CareerTimeline({ variant = 'light' }: CareerTimelineProps) {
  const isDark = variant === 'dark';
  const [expandedId, setExpandedId] = useState<string>(leadershipExperience[0]?.id ?? '');
  const activeRole =
    leadershipExperience.find((r) => r.id === expandedId) ?? leadershipExperience[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Interactive Executive Tenure Index */}
      <div className="lg:col-span-4 space-y-3">
        <p
          className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
            isDark ? 'text-[#D3F472]' : 'text-[#2C6214]'
          }`}
        >
          Select Institutional Mandate
        </p>
        <div
          className={`divide-y border ${
            isDark
              ? 'divide-[#F7F8F6]/15 border-[#F7F8F6]/15 bg-[#081712]/55'
              : 'divide-[#0D221B]/12 border-[#0D221B]/15 bg-white'
          }`}
        >
          {leadershipExperience.map((role, idx) => {
            const active = expandedId === role.id;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setExpandedId(role.id)}
                aria-expanded={active}
                className={`relative flex w-full items-start justify-between gap-3 p-5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#081712] text-[#F7F8F6]'
                    : isDark
                    ? 'text-[#F7F8F6]/80 hover:bg-[#0D221B]/75'
                    : 'text-[#0D221B] hover:bg-[#F2F4F0]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="leadership-active-indicator"
                    aria-hidden="true"
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    className="absolute inset-x-0 top-0 h-[2px] bg-[#BFE84C]"
                  />
                )}
                <div>
                  <p
                    className={`font-mono text-[11px] tabular-nums ${
                      active
                        ? 'text-[#D3F472]'
                        : isDark
                        ? 'text-[#BFE84C]/85'
                        : 'text-[#2C6214]'
                    }`}
                  >
                    0{idx + 1} · {role.duration}
                  </p>
                  <p className="mt-1.5 font-serif text-lg font-semibold leading-snug">
                    {role.position}
                  </p>
                  <p
                    className={`mt-1 text-xs ${
                      active
                        ? 'text-[#F7F8F6]/75'
                        : isDark
                        ? 'text-[#F7F8F6]/60'
                        : 'text-[#4C5A54]'
                    }`}
                  >
                    {role.organization}
                  </p>
                </div>
                <ChevronDown
                  className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-200 ${
                    active ? 'rotate-180 text-[#BFE84C]' : '-rotate-90 opacity-60'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Active Role Executive Dossier */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          {activeRole && (
            <motion.article
              key={activeRole.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className={`border p-6 sm:p-9 ${
                isDark
                  ? 'border-[#F7F8F6]/15 bg-[#081712]/70 text-[#F7F8F6]'
                  : 'border-[#0D221B]/15 bg-white text-[#111916]'
              }`}
            >
              <div
                className={`flex flex-wrap items-baseline justify-between gap-3 border-b pb-5 ${
                  isDark ? 'border-[#F7F8F6]/15' : 'border-[#0D221B]/12'
                }`}
              >
                <div>
                  <p
                    className={`font-mono text-xs uppercase tracking-[0.14em] tabular-nums ${
                      isDark ? 'text-[#D3F472]' : 'text-[#2C6214]'
                    }`}
                  >
                    {activeRole.duration} · {activeRole.location}
                  </p>
                  <h3
                    className={`mt-2 font-serif text-2xl sm:text-3xl font-semibold ${
                      isDark ? 'text-[#F7F8F6]' : 'text-[#0D221B]'
                    }`}
                  >
                    {activeRole.position}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-medium ${
                      isDark ? 'text-[#F7F8F6]/80' : 'text-[#4C5A54]'
                    }`}
                  >
                    {activeRole.organization}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-12">
                <div className="md:col-span-7">
                  <p
                    className={`text-[11px] font-medium tracking-[0.14em] uppercase ${
                      isDark ? 'text-[#D3F472]' : 'text-[#2C6214]'
                    }`}
                  >
                    Executive Responsibilities
                  </p>
                  <ul
                    className={`mt-3 space-y-3 text-sm leading-relaxed ${
                      isDark ? 'text-[#F7F8F6]/85' : 'text-[#111916]/85'
                    }`}
                  >
                    {activeRole.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${
                            isDark ? 'bg-[#BFE84C]' : 'bg-[#2C6214]'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`md:col-span-5 md:border-l md:pl-6 ${
                    isDark ? 'md:border-[#F7F8F6]/15' : 'md:border-[#0D221B]/12'
                  }`}
                >
                  <p
                    className={`text-[11px] font-medium tracking-[0.14em] uppercase ${
                      isDark ? 'text-[#D3F472]' : 'text-[#2C6214]'
                    }`}
                  >
                    Measured Institutional Impact
                  </p>
                  <ul
                    className={`mt-3 space-y-3 text-sm leading-relaxed ${
                      isDark ? 'text-[#F7F8F6]/85' : 'text-[#111916]/85'
                    }`}
                  >
                    {activeRole.contributions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className={isDark ? 'text-[#BFE84C]' : 'text-[#2C6214]'}
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
