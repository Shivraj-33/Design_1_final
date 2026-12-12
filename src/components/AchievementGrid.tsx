import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, Check, ChevronDown, ChevronLeft, ChevronRight, Copy, Eye, X } from 'lucide-react';
import { achievementsList, type AchievementItem } from '../data/achievements';
import { profileData } from '../data/profile';
import { EASE_EDITORIAL, viewportOnce } from '../utils/motion';

interface AchievementGridProps {
  limit?: number;
  expandable?: boolean;
}

export function AchievementGrid({ limit, expandable = true }: AchievementGridProps) {
  const [showAll, setShowAll] = useState(false);
  const initialCount = limit ?? 3;
  const items =
    expandable && !showAll
      ? achievementsList.slice(0, initialCount)
      : limit && !expandable
      ? achievementsList.slice(0, limit)
      : achievementsList;

  const [featured, ...rest] = items;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const activeItem: AchievementItem | null =
    activeIndex !== null ? achievementsList[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % achievementsList.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + achievementsList.length) % achievementsList.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex]);

  const openCertificateById = (id: string) => {
    const idx = achievementsList.findIndex((item) => item.id === id);
    if (idx !== -1) {
      setCopiedCode(false);
      setActiveIndex(idx);
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  if (!featured) return null;

  return (
    <div className="space-y-6">
      {/* Asymmetric Featured Distinction Spotlight */}
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
        className="relative grid grid-cols-1 gap-6 border border-[#0D221B]/15 bg-white p-7 sm:p-9 lg:grid-cols-12 lg:items-center transition-colors hover:border-[#2C6214]/55"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2C6214] via-[#BFE84C] to-transparent"
        />
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2C6214] tabular-nums">
            Lead Distinction · {featured.year}
          </p>
          <p className="mt-2 text-xs font-medium uppercase tracking-wider text-[#4C5A54]">
            {featured.institution}
          </p>
          <p className="mt-3 font-mono text-[11px] text-[#4C5A54] tabular-nums">
            Ref: {featured.certificateCode}
          </p>
        </div>
        <div className="lg:col-span-8 lg:border-l lg:border-[#0D221B]/12 lg:pl-8">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0D221B] leading-snug">
            {featured.title}
          </h3>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4C5A54]">
            {featured.description}
          </p>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => openCertificateById(featured.id)}
              className="inline-flex items-center gap-2 border border-[#0D221B] px-4 py-2 text-xs font-medium text-[#0D221B] hover:bg-[#0D221B] hover:text-[#BFE84C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Certificate Plate</span>
            </button>
          </div>
        </div>
      </motion.article>

      {/* Secondary Honor Roll */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 divide-y divide-[#0D221B]/12 border border-[#0D221B]/12 bg-[#F2F4F0] md:grid-cols-2 md:divide-y-0 md:divide-x">
          {rest.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={viewportOnce}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.16), ease: EASE_EDITORIAL }}
              className={`group relative flex flex-col justify-between p-6 sm:p-7 transition-colors hover:bg-white ${
                idx >= 2 ? 'md:border-t md:border-[#0D221B]/12' : ''
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[#2C6214] transition-all duration-300 group-hover:w-full"
              />
              <div>
                <p className="text-xs font-mono text-[#2C6214] tabular-nums">
                  {item.category} <span aria-hidden="true">·</span> {item.year}
                </p>
                <h4 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#0D221B] leading-snug group-hover:text-[#2C6214] transition-colors">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4C5A54]">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#0D221B]/10 pt-4">
                <p className="text-xs font-medium text-[#111916]/80">
                  {item.institution}
                </p>
                <button
                  type="button"
                  onClick={() => openCertificateById(item.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2C6214] hover:text-[#0D221B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect Certificate</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {expandable && achievementsList.length > initialCount && (
        <div>
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 border border-[#0D221B]/30 bg-white px-5 py-2.5 text-xs font-medium text-[#0D221B] hover:border-[#2C6214] hover:bg-[#0D221B] hover:text-[#F7F8F6] transition-colors cursor-pointer"
          >
            <span>
              {showAll
                ? 'Collapse Honor Roll'
                : `View All ${achievementsList.length} Honors & Fellowships`}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                showAll ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      )}

      {/* Certificate & Award Document Lightbox Viewer */}
      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-lightbox-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#081712]/80 backdrop-blur-xs"
              onClick={() => setActiveIndex(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
              className="relative z-10 w-full max-w-3xl border border-[#BFE84C]/45 bg-[#F7F8F6] p-4 sm:p-7 shadow-2xl max-h-[92vh] overflow-y-auto"
            >
              {/* Lightbox Toolbar */}
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2C6214] tabular-nums">
                    Archival Credential {(activeIndex ?? 0) + 1} of {achievementsList.length} ·{' '}
                    {activeItem.certificateCode}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyCode(activeItem.certificateCode)}
                    className="inline-flex items-center gap-1.5 border border-[#0D221B]/25 bg-white px-3 py-1.5 text-xs font-medium text-[#0D221B] hover:bg-[#ECEFE9] transition-colors cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2C6214]" />
                        <span>Copied ID</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Ref ID</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close certificate viewer"
                    className="flex h-9 w-9 items-center justify-center border border-[#0D221B]/25 bg-white text-[#0D221B] hover:bg-[#ECEFE9] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Archival Document Plate */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  className="relative border-2 border-[#0D221B]/25 bg-white p-6 sm:p-10 text-[#111916]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 border border-[#2C6214]/45"
                  />

                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center border border-[#BFE84C] bg-[#0D221B] text-[#BFE84C]">
                      <Award className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
                    </div>

                    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#2C6214]">
                      {activeItem.sealLabel}
                    </p>

                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#4C5A54]">
                      {activeItem.institution} · {activeItem.conferralLocation}
                    </p>

                    <h3
                      id="certificate-lightbox-title"
                      className="mt-5 font-serif text-2xl sm:text-3xl font-semibold text-[#0D221B] max-w-xl leading-snug"
                    >
                      {activeItem.title}
                    </h3>

                    <div className="my-5 h-px w-20 bg-[#2C6214]/70" />

                    <p className="text-xs uppercase tracking-[0.16em] text-[#4C5A54]">
                      Presented To
                    </p>
                    <p className="mt-1 font-serif text-2xl sm:text-[1.7rem] italic text-[#2C6214]">
                      {profileData.fullName}
                    </p>

                    <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#111916]/90">
                      {activeItem.citationText}
                    </p>

                    <div className="mt-8 grid w-full max-w-lg grid-cols-1 gap-4 border-t border-[#0D221B]/15 pt-5 text-xs sm:grid-cols-3">
                      <div>
                        <p className="uppercase tracking-wider text-[#4C5A54]">
                          Category
                        </p>
                        <p className="mt-1 font-medium text-[#0D221B]">
                          {activeItem.category}
                        </p>
                      </div>
                      <div>
                        <p className="uppercase tracking-wider text-[#4C5A54]">
                          Year / Tenure
                        </p>
                        <p className="mt-1 font-mono text-[#2C6214] tabular-nums">
                          {activeItem.year}
                        </p>
                      </div>
                      <div>
                        <p className="uppercase tracking-wider text-[#4C5A54]">
                          Registry Code
                        </p>
                        <p className="mt-1 font-mono text-[#0D221B] tabular-nums">
                          {activeItem.certificateCode}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Lightbox Footer Controls */}
              <div className="mt-4 flex items-center justify-between">
                <p className="text-xs text-[#4C5A54]">
                  Use arrow keys or buttons to browse credentials
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + achievementsList.length) % achievementsList.length
                      )
                    }
                    aria-label="Previous certificate"
                    className="inline-flex h-9 items-center gap-1 border border-[#0D221B]/25 bg-white px-3 text-xs font-medium text-[#0D221B] hover:bg-[#ECEFE9] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % achievementsList.length
                      )
                    }
                    aria-label="Next certificate"
                    className="inline-flex h-9 items-center gap-1 border border-[#0D221B]/25 bg-white px-3 text-xs font-medium text-[#0D221B] hover:bg-[#ECEFE9] cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
