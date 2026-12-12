import { motion } from 'motion/react';
import { HeroSection } from '../components/HeroSection';
import { ProfileHighlights } from '../components/ProfileHighlights';
import { AboutSection } from '../components/AboutSection';
import { EducationTimeline } from '../components/EducationTimeline';
import { CareerTimeline } from '../components/CareerTimeline';
import { ResearchImpactBand } from '../components/ResearchImpactBand';
import { ResearchSection } from '../components/ResearchSection';
import { GuidanceSection } from '../components/GuidanceSection';
import { BooksMonographShelf, PublicationList } from '../components/PublicationList';
import { AchievementGrid } from '../components/AchievementGrid';
import { EventGallery } from '../components/EventGallery';
import { ContactSection } from '../components/ContactSection';
import { EditorialMaskReveal, RuleReveal, SectionKicker } from '../components/Reveal';
import { EASE_EDITORIAL, viewportOnce } from '../utils/motion';

const institutionalPillars = [
  {
    number: '01',
    title: 'Directorate & Institutional Strategy',
    description:
      'Guiding academic operations, faculty mentoring, student placement readiness, and industry advisory engagement.',
  },
  {
    number: '02',
    title: 'Quality Council & Accreditation',
    description:
      'Chairing the Institutional Quality Council to align curriculum documentation, research metrics, and student progression with national benchmarks.',
  },
  {
    number: '03',
    title: 'Doctoral & Examination Governance',
    description:
      'Serving as Ph.D. Selection Committee Chairperson, Subject Expert, Paper Setter, and Moderator upholding academic standards.',
  },
];

export function Home() {
  return (
    <>
      <HeroSection />
      <ProfileHighlights />

      {/* Band 01: Strategic Mandate & Academic Ethos (Porcelain) */}
      <AboutSection />

      {/* Band 02: Academic Qualifications Matrix + Expandable Full History (Crisp Gallery White) */}
      <section
        id="qualifications"
        className="border-b border-[#0D221B]/12 bg-[#FFFFFF] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <EditorialMaskReveal className="mb-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionKicker index="02" label="Academic Credentials" tone="light" />
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#0D221B]">
                  Educational <span className="italic font-normal text-[#2C6214]">Qualifications</span>
                </h2>
              </div>
              <p className="font-mono text-xs text-[#4C5A54] tabular-nums">
                Ph.D. · M.Phil. · M.B.A. · M.Com. · B.Com.
              </p>
            </div>
            <RuleReveal tone="forest" className="mt-5" />
          </EditorialMaskReveal>
          <EducationTimeline layout="matrix" expandable />
        </div>
      </section>

      {/* Band 03: Executive Leadership & Governance Dossier (Forest Canopy Spotlight) */}
      <section
        id="leadership"
        className="relative bg-[#15352B] py-16 text-[#F7F8F6] sm:py-22"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 space-y-12">
          <EditorialMaskReveal>
            <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionKicker index="03" label="Executive & Institutional Roles" tone="dark" />
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#F7F8F6]">
                  Leadership &amp;{' '}
                  <span className="italic font-normal text-[#D3F472]">Governance</span>
                </h2>
              </div>
              <p className="font-mono text-xs text-[#D3F472] tabular-nums">
                14+ Years Executive Academic Leadership
              </p>
            </div>
            <RuleReveal tone="lime" />
          </EditorialMaskReveal>

          {/* 3 Governance Pillars */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {institutionalPillars.map((pillar, idx) => (
              <motion.article
                key={pillar.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={viewportOnce}
                transition={{ duration: 0.4, delay: idx * 0.07, ease: EASE_EDITORIAL }}
                className="group relative border border-[#F7F8F6]/15 bg-[#081712]/50 p-6 transition-colors hover:border-[#BFE84C]/60"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#BFE84C] transition-all duration-300 group-hover:w-full"
                />
                <p className="font-mono text-xs text-[#D3F472] tabular-nums">
                  {pillar.number}. Governance Pillar
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#F7F8F6] group-hover:text-[#D3F472] transition-colors">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F7F8F6]/75">
                  {pillar.description}
                </p>
              </motion.article>
            ))}
          </div>

          <CareerTimeline variant="dark" />
        </div>
      </section>

      {/* Band 04: Quantitative Scholarly Impact with Animated Counters (Abyssal Forest) */}
      <ResearchImpactBand />

      {/* Band 05: Research Domains & Ph.D. Supervision Ledger (Porcelain) */}
      <section
        id="research"
        className="border-b border-[#0D221B]/12 bg-[#F7F8F6] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 space-y-16">
          <div>
            <EditorialMaskReveal className="mb-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <SectionKicker index="05" label="Scholarship & Subject Expertise" tone="light" />
                  <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#0D221B]">
                    Research Domains &amp;{' '}
                    <span className="italic font-normal text-[#2C6214]">Ph.D. Mentorship</span>
                  </h2>
                </div>
                <p className="font-mono text-xs text-[#4C5A54] tabular-nums">
                  12 Doctoral Scholars · 4 Research Domains
                </p>
              </div>
              <RuleReveal tone="moss" className="mt-5" />
            </EditorialMaskReveal>
            <ResearchSection />
          </div>

          <GuidanceSection variant="light" />
        </div>
      </section>

      {/* Band 06: Authored Textbooks Shelf & Full Filterable Archive (Crisp Gallery White) */}
      <section
        id="publications"
        className="border-b border-[#0D221B]/12 bg-[#FFFFFF] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 space-y-14">
          <div>
            <EditorialMaskReveal className="mb-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <SectionKicker index="06" label="Authored Textbooks & Scholarly Papers" tone="light" />
                  <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#0D221B]">
                    Books &amp; Complete{' '}
                    <span className="italic font-normal text-[#2C6214]">Publications Archive</span>
                  </h2>
                </div>
                <p className="font-mono text-xs text-[#4C5A54] tabular-nums">
                  Searchable Catalog · APA &amp; BibTeX Citation
                </p>
              </div>
              <RuleReveal tone="moss" className="mt-5" />
            </EditorialMaskReveal>

            <BooksMonographShelf limit={3} />
          </div>

          <div>
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#0D221B]/12 pb-3">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#4C5A54]">
                Filterable Bibliographic Archive (Books, Journals &amp; Conference Proceedings)
              </p>
              <span className="font-mono text-xs text-[#2C6214]">
                One-Click APA / BibTeX &amp; Dossier Viewer
              </span>
            </div>
            <PublicationList isPreview={false} />
          </div>
        </div>
      </section>

      {/* Band 07: Honors & Visual Activities Archive (Mineral Tint Surface) */}
      <section className="border-b border-[#0D221B]/12 bg-[#F2F4F0] py-16 sm:py-22">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 space-y-16">
          <div id="honors">
            <EditorialMaskReveal className="mb-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <SectionKicker index="07" label="Honors & Inspectable Credentials" tone="light" />
                  <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#0D221B]">
                    Recognitions &amp;{' '}
                    <span className="italic font-normal text-[#2C6214]">Distinctions</span>
                  </h2>
                </div>
                <p className="font-mono text-xs text-[#4C5A54]">
                  Click Any Honor to Open Certificate Plate
                </p>
              </div>
              <RuleReveal tone="moss" className="mt-5" />
            </EditorialMaskReveal>
            <AchievementGrid expandable />
          </div>

          <div id="gallery" className="border-t border-[#0D221B]/12 pt-14">
            <EditorialMaskReveal className="mb-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <SectionKicker index="08" label="Symposia, Seminars & Convocations" tone="light" />
                  <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#0D221B]">
                    Academic Activities{' '}
                    <span className="italic font-normal text-[#2C6214]">Gallery</span>
                  </h2>
                </div>
                <p className="font-mono text-xs text-[#4C5A54]">
                  Filter by Category · Click Plate to Zoom
                </p>
              </div>
              <RuleReveal tone="moss" className="mt-5" />
            </EditorialMaskReveal>
            <EventGallery showFilters />
          </div>
        </div>
      </section>

      {/* Band 08: Academic Correspondence (Porcelain) */}
      <section id="contact" className="bg-[#F7F8F6] py-16 sm:py-22">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <EditorialMaskReveal className="mb-10">
            <SectionKicker index="09" label="Academic Correspondence" tone="light" />
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#0D221B]">
              Contact &amp;{' '}
              <span className="italic font-normal text-[#2C6214]">Institutional Office</span>
            </h2>
            <RuleReveal tone="moss" className="mt-5" />
          </EditorialMaskReveal>
          <ContactSection />
        </div>
      </section>
    </>
  );
}
