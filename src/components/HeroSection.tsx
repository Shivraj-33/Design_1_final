import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, FileText } from 'lucide-react';
import { profileData } from '../data/profile';
import { PortraitFrame } from './PortraitFrame';
import { useCvModal } from './CvPreviewModal';
import { scrollToSection } from '../utils/scrollToSection';
import { EASE_EDITORIAL } from '../utils/motion';
import { itemVariants, staggerContainer } from './heroMotion';

export function HeroSection() {
  const { openCvModal } = useCvModal();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const ambientY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 16]);

  return (
    <section
      id="overview"
      ref={heroRef}
      className="relative overflow-x-clip border-b border-[#BFE84C]/25 bg-gradient-to-br from-[#081712] via-[#0D221B] to-[#15352B] text-[#F7F8F6]"
    >
      {/* Subtle architectural meridian lines & botanical grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grain opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12"
      >
        <div className="grid h-full grid-cols-12">
          <div className="col-span-4 border-r border-[#F7F8F6]/[0.05]" />
          <div className="col-span-4 border-r border-[#F7F8F6]/[0.05]" />
          <div className="col-span-4" />
        </div>
      </div>

      {/* Restrained radial forest-citron ambient sheen */}
      <motion.div
        aria-hidden="true"
        style={{ y: ambientY }}
        className="pointer-events-none absolute -right-24 -top-12 h-[420px] w-[420px] rounded-full bg-[#BFE84C]/[0.08] blur-3xl hidden md:block"
      />

      <div className="relative mx-auto max-w-[1360px] px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-22">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Typographic Monument Column */}
          <motion.div
            style={{ y: textY }}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <motion.div variants={itemVariants} className="flex items-center gap-3">
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
                  className="h-px w-10 origin-left bg-[#BFE84C]"
                  aria-hidden="true"
                />
                <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#D3F472]">
                  {profileData.kicker}
                </p>
              </motion.div>

              <div className="mt-6 overflow-hidden">
                <motion.h1
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: EASE_EDITORIAL }}
                  className="font-serif text-4xl font-semibold tracking-tight text-[#F7F8F6] sm:text-5xl lg:text-[4.1rem] leading-[1.04]"
                >
                  {profileData.firstNamePrefix}{' '}
                  <span className="italic font-medium text-[#D3F472]">
                    {profileData.lastName}
                  </span>
                </motion.h1>
              </div>

              <motion.p
                variants={itemVariants}
                className="mt-4 font-mono text-xs tracking-[0.12em] text-[#F7F8F6]/75 tabular-nums"
              >
                {profileData.credentialsLine}
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="mt-6 space-y-1.5 border-t border-[#F7F8F6]/15 pt-5"
              >
                <p className="text-base sm:text-lg font-medium text-[#F7F8F6]">
                  {profileData.primaryDesignation}
                </p>
                <p className="text-sm text-[#D3F472]">
                  {profileData.primaryInstitution} · {profileData.institutionLocation}
                </p>
                <p className="text-sm text-[#F7F8F6]/75">{profileData.secondaryDesignation}</p>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="mt-6 max-w-xl text-base leading-relaxed text-[#F7F8F6]/85 tracking-[0.01em]"
              >
                {profileData.heroSummary}
              </motion.p>

              {/* Hairline-framed Signature Pull-Quote */}
              <motion.blockquote
                variants={itemVariants}
                className="mt-7 max-w-xl border-y border-[#BFE84C]/35 py-4 font-serif text-lg sm:text-xl italic text-[#F7F8F6]/95 leading-relaxed"
              >
                &ldquo;{profileData.signatureQuote}&rdquo;
              </motion.blockquote>
            </div>

            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex flex-wrap items-center gap-4">
                <motion.button
                  type="button"
                  onClick={openCvModal}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden bg-[#BFE84C] px-6 py-3.5 text-sm font-semibold text-[#081712] transition-colors duration-200 hover:bg-[#D3F472] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3F472]"
                >
                  <FileText className="relative z-10 h-4 w-4" aria-hidden="true" />
                  <span className="relative z-10">Preview &amp; Download CV</span>
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => scrollToSection('biography')}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                  className="group inline-flex items-center gap-2.5 border border-[#F7F8F6]/30 bg-[#081712]/45 px-6 py-3.5 text-sm font-medium text-[#F7F8F6] transition-colors duration-150 hover:border-[#BFE84C] hover:text-[#D3F472] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BFE84C]"
                >
                  <span>Executive Biography</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.button>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('biography')}
                aria-label="Scroll to Executive Biography"
                className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F7F8F6]/65 hover:text-[#D3F472] transition-colors cursor-pointer"
              >
                <span>Scroll</span>
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Museum-Mounted Parallax Portrait Plate */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_EDITORIAL }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <div className="relative pl-0 sm:pl-5 pt-0 sm:pt-5">
              <motion.div
                aria-hidden="true"
                style={{ y: frameY }}
                className="pointer-events-none absolute -bottom-2 -right-2 left-8 top-8 hidden border border-[#BFE84C]/45 sm:block"
              />
              <motion.div
                style={{ y: portraitY, scale: portraitScale }}
                className="relative bg-[#081712] p-2.5 border border-[#F7F8F6]/15 shadow-[0_24px_60px_rgba(4,12,9,0.5)]"
              >
                <PortraitFrame variant="hero" tone="dark" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
