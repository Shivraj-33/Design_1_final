import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { profileData } from '../data/profile';
import { EditorialImage } from './EditorialImage';
import { scrollToSection } from '../utils/scrollToSection';
import { EASE_EDITORIAL, viewportOnce } from '../utils/motion';
import { SectionKicker } from './Reveal';

interface AboutSectionProps {
  embedded?: boolean;
}

export function AboutSection({ embedded = false }: AboutSectionProps) {
  const [showFullBio, setShowFullBio] = useState(false);

  const content = (
    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
      {/* Left Visual & Ethos Column */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
        className="lg:col-span-5 space-y-6"
      >
        <figure className="group">
          <div className="border border-[#0D221B]/15 p-2.5 bg-white overflow-hidden">
            <EditorialImage
              src="/src/assets/images/academic_library_archive_1796142246102.jpg"
              alt="Commerce and finance academic reading room representing scholarly research heritage"
              aspectClass="aspect-[4/3]"
              className="group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-2 text-xs text-[#4C5A54]">
            <span className="font-serif italic">
              Plate 02 — Commerce &amp; Finance Reference Library
            </span>
            <span className="font-mono text-[11px] tracking-wider text-[#2C6214]">
              Pune Archive
            </span>
          </figcaption>
        </figure>

        <div className="border border-[#0D221B]/15 bg-white p-6 transition-colors hover:border-[#2C6214]/50">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2C6214]">
            Pedagogical Credo
          </p>
          <blockquote className="mt-3 font-serif text-lg italic text-[#0D221B] leading-relaxed">
            &ldquo;{profileData.teachingPhilosophy.quote}&rdquo;
          </blockquote>
          <p className="mt-3 border-t border-[#0D221B]/10 pt-3 text-xs leading-relaxed text-[#4C5A54]">
            {profileData.teachingPhilosophy.body}
          </p>
        </div>
      </motion.div>

      {/* Right Executive Narrative & 4-Part Strategic Mandate Grid */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.5, delay: 0.08, ease: EASE_EDITORIAL }}
        className="lg:col-span-7"
      >
        <SectionKicker index="01" label="Mission & Academic Ethos" tone="light" />
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#0D221B] leading-[1.08]">
          {profileData.aboutHeading}
        </h2>

        <div className="mt-6 space-y-4 text-base leading-relaxed text-[#111916]/90 max-w-2xl">
          <p className="editorial-dropcap">{profileData.aboutSummary[0]}</p>
          <p>{profileData.aboutSummary[1]}</p>
        </div>

        {/* Inline Expandable Full Biography & Leadership Philosophy */}
        <AnimatePresence initial={false}>
          {showFullBio && (
            <motion.div
              key="full-bio-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
              className="overflow-hidden"
            >
              <div className="mt-5 space-y-5 border-t border-[#0D221B]/12 pt-5">
                {profileData.aboutSummary.slice(2).map((paragraph, idx) => (
                  <p key={idx} className="max-w-2xl text-base leading-relaxed text-[#111916]/90">
                    {paragraph}
                  </p>
                ))}

                <div className="border border-[#0D221B]/15 bg-white p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2C6214]">
                    {profileData.leadershipPhilosophy.title}
                  </p>
                  <blockquote className="mt-2 font-serif text-lg italic text-[#0D221B] leading-relaxed">
                    &ldquo;{profileData.leadershipPhilosophy.quote}&rdquo;
                  </blockquote>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4C5A54]">
                    {profileData.leadershipPhilosophy.body}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 4-Part Strategic Mandate Grid */}
        <div className="mt-9 grid grid-cols-1 border border-[#0D221B]/15 bg-white sm:grid-cols-2">
          {profileData.strategicMandates.map((mandate, idx) => (
            <motion.article
              key={mandate.index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              viewport={viewportOnce}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_EDITORIAL }}
              className={`group relative p-5 sm:p-6 transition-colors hover:bg-[#F2F4F0] ${
                idx % 2 === 1 ? 'sm:border-l sm:border-[#0D221B]/12' : ''
              } ${idx >= 2 ? 'border-t border-[#0D221B]/12' : ''} ${
                idx === 1 ? 'border-t border-[#0D221B]/12 sm:border-t-0' : ''
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#2C6214] transition-all duration-300 group-hover:w-full"
              />
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-medium text-[#2C6214] tabular-nums">
                  {mandate.index}.
                </span>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#4C5A54]">
                  {mandate.focus}
                </span>
              </div>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#0D221B] group-hover:text-[#2C6214] transition-colors">
                {mandate.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4C5A54]">
                {mandate.description}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowFullBio((prev) => !prev)}
            aria-expanded={showFullBio}
            className="inline-flex items-center gap-2 bg-[#0D221B] px-5 py-3 text-sm font-medium text-[#F7F8F6] hover:bg-[#BFE84C] hover:text-[#081712] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>{showFullBio ? 'Collapse Extended Biography' : 'Read Full Biography & Philosophy'}</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                showFullBio ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => scrollToSection('qualifications')}
            className="group inline-flex items-center gap-2 border border-[#0D221B]/30 bg-white px-5 py-3 text-sm font-medium text-[#0D221B] hover:border-[#2C6214] hover:text-[#2C6214] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Academic Qualifications</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section
      id="biography"
      className="border-b border-[#0D221B]/12 bg-[#F7F8F6] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">{content}</div>
    </section>
  );
}
