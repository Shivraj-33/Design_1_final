import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { educationTimeline, professionalDevelopment } from '../data/education';
import { EASE_EDITORIAL, viewportOnce } from '../utils/motion';

interface EducationTimelineProps {
  limit?: number;
  layout?: 'ledger' | 'matrix';
  expandable?: boolean;
}

export function EducationTimeline({
  limit,
  layout = 'ledger',
  expandable = true,
}: EducationTimelineProps) {
  const [expanded, setExpanded] = useState(false);

  if (layout === 'matrix') {
    const visibleItems =
      expandable && !expanded
        ? educationTimeline.slice(0, 3)
        : limit
        ? educationTimeline.slice(0, limit)
        : educationTimeline;
    const [lead, ...others] = visibleItems;
    if (!lead) return null;

    return (
      <div className="space-y-6">
        {/* Featured Doctoral Qualification Banner */}
        <motion.article
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
          className="relative grid grid-cols-1 gap-6 border border-[#0D221B]/15 bg-[#F2F4F0] p-6 sm:p-8 lg:grid-cols-12 lg:items-center transition-colors hover:border-[#2C6214]/55"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2C6214] via-[#BFE84C] to-transparent"
          />
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#2C6214] tabular-nums">
              Highest Degree · {lead.period}
            </p>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#0D221B]">
              {lead.degree}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-[#15352B]">{lead.specialization}</p>
          </div>
          <div className="lg:col-span-8 lg:border-l lg:border-[#0D221B]/12 lg:pl-8">
            <p className="text-xs font-mono uppercase tracking-wider text-[#4C5A54]">
              {lead.institution}
            </p>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#111916]/85">
              {lead.description}
            </p>
            {lead.milestones.length > 0 && (
              <p className="mt-3 text-xs text-[#2C6214] font-medium">
                {lead.milestones.join(' · ')}
              </p>
            )}
          </div>
        </motion.article>

        {/* Remaining Postgraduate & Undergraduate Matrix */}
        {others.length > 0 && (
          <div className="grid grid-cols-1 divide-y divide-[#0D221B]/12 border border-[#0D221B]/15 bg-white md:grid-cols-2 md:divide-y-0 md:divide-x">
            {others.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                viewport={viewportOnce}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE_EDITORIAL }}
                className={`group relative p-6 sm:p-7 transition-colors hover:bg-[#F2F4F0] ${
                  idx >= 2 ? 'md:border-t md:border-[#0D221B]/12' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[#2C6214] transition-all duration-300 group-hover:w-full"
                />
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#2C6214] tabular-nums">
                    {item.period}
                  </span>
                  <span className="text-[11px] tracking-[0.08em] text-[#4C5A54]">
                    {item.specialization}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#0D221B] group-hover:text-[#2C6214] transition-colors">
                  {item.degree}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#4C5A54]">{item.institution}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#111916]/85">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        )}

        {/* Inline Expanded Professional Development & Quality Assurance */}
        <AnimatePresence initial={false}>
          {expandable && expanded && (
            <motion.div
              key="expanded-dev-pillars"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
              className="overflow-hidden"
            >
              <div className="pt-4">
                <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-[#2C6214]">
                  Continuous Academic Service &amp; Quality Assurance
                </p>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {professionalDevelopment.map((item, idx) => (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                      className="border border-[#0D221B]/12 bg-[#F2F4F0] p-6 transition-colors hover:border-[#2C6214]/50"
                    >
                      <p className="text-xs font-mono text-[#2C6214]">{item.category}</p>
                      <h4 className="mt-2 font-serif text-xl font-semibold text-[#0D221B]">
                        {item.title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4C5A54]">{item.body}</p>
                    </motion.article>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {expandable && (
          <div className="pt-2">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 border border-[#0D221B]/30 bg-white px-5 py-2.5 text-xs font-medium text-[#0D221B] hover:border-[#2C6214] hover:bg-[#0D221B] hover:text-[#F7F8F6] transition-colors cursor-pointer"
            >
              <span>
                {expanded
                  ? 'Collapse Additional Degrees & Quality Service'
                  : `View All ${educationTimeline.length} Degrees & Quality Service`}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  expanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </motion.button>
          </div>
        )}
      </div>
    );
  }

  const items = limit ? educationTimeline.slice(0, limit) : educationTimeline;

  return (
    <div className="relative pl-6 sm:pl-10">
      {/* Animated vertical timeline progression line */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
        className="absolute left-2 sm:left-3 top-2 bottom-2 w-px origin-top bg-[#0D221B]/20"
      />
      <div className="divide-y divide-[#0D221B]/12 border-y border-[#0D221B]/15 bg-white px-6 sm:px-8">
        {items.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.36, delay: idx * 0.05, ease: EASE_EDITORIAL }}
            className="relative grid grid-cols-1 gap-4 py-7 sm:py-8 lg:grid-cols-12 lg:gap-8"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[2.15rem] sm:-left-[2.95rem] top-9 h-2.5 w-2.5 border border-[#0D221B] bg-[#BFE84C]"
            />
            <div className="lg:col-span-3">
              <p className="font-mono text-sm font-medium text-[#2C6214] tabular-nums">
                {item.period}
              </p>
              <p className="mt-1 text-xs tracking-[0.08em] text-[#4C5A54]">
                {item.specialization}
              </p>
            </div>

            <div className="lg:col-span-9">
              <h3 className="font-serif text-2xl font-semibold text-[#0D221B]">
                {item.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#4C5A54]">{item.institution}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#111916]/85">
                {item.description}
              </p>

              {item.milestones.length > 0 && (
                <ul className="mt-4 flex flex-col gap-1.5 text-xs text-[#4C5A54]">
                  {item.milestones.map((milestone) => (
                    <li key={milestone} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#2C6214]">
                        —
                      </span>
                      <span>{milestone}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
