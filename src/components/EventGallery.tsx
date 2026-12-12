import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { academicEvents, type AcademicEventItem, type EventCategory } from '../data/events';
import { EditorialImage } from './EditorialImage';
import { EASE_EDITORIAL } from '../utils/motion';

interface EventGalleryProps {
  showFilters?: boolean;
}

const categories: EventCategory[] = [
  'All',
  'Conferences',
  'Seminars & FDPs',
  'Publications',
  'Institutional Events',
];

export function EventGallery({ showFilters = true }: EventGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleEvents =
    selectedCategory === 'All'
      ? academicEvents
      : academicEvents.filter((item) => item.category === selectedCategory);

  const activeItem: AcademicEventItem | null =
    lightboxIndex !== null ? visibleEvents[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleEvents.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleEvents.length) % visibleEvents.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleEvents.length]);

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter academic gallery by activity category"
          className="mb-8 flex flex-wrap items-center gap-1 bg-[#ECEFE9] p-1 w-fit"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`relative px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#BFE84C]' : 'text-[#4C5A54] hover:text-[#0D221B]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-filter-active"
                    aria-hidden="true"
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    className="absolute inset-0 bg-[#0D221B]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Editorial Asymmetric Grid: Lead feature spans full 12-col split when showing multiple, others in balanced 2-col plates */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleEvents.map((item, idx) => {
            const isLeadPlate = idx === 0 && visibleEvents.length > 2;
            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.34, delay: idx * 0.04, ease: EASE_EDITORIAL }}
                className={`group relative border border-[#0D221B]/12 bg-white p-4 sm:p-5 transition-colors hover:border-[#2C6214]/55 ${
                  isLeadPlate ? 'md:col-span-12' : 'md:col-span-6'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#2C6214] transition-all duration-300 group-hover:w-full"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D221B] ${
                    isLeadPlate ? 'grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center' : ''
                  }`}
                  aria-label={`Inspect ${item.title} in lightbox`}
                >
                  <div className={`overflow-hidden ${isLeadPlate ? 'md:col-span-7' : ''}`}>
                    <EditorialImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      aspectClass={isLeadPlate ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                      className="group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <figcaption className={isLeadPlate ? 'md:col-span-5 md:pl-2' : 'mt-4'}>
                    <p className="text-xs font-mono text-[#2C6214] tabular-nums">
                      {item.category} <span aria-hidden="true">·</span> {item.dateLabel}
                    </p>
                    <h3
                      className={`mt-2 font-serif font-semibold text-[#0D221B] group-hover:text-[#2C6214] transition-colors ${
                        isLeadPlate ? 'text-2xl sm:text-3xl leading-snug' : 'text-xl sm:text-2xl'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4C5A54]">
                      {item.description}
                    </p>
                    <p className="mt-3 font-serif text-xs italic text-[#4C5A54]/90">
                      {item.caption}
                    </p>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#081712]/85 backdrop-blur-xs"
              onClick={() => setLightboxIndex(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="relative z-10 w-full max-w-4xl border border-[#BFE84C]/40 bg-[#F7F8F6] p-4 sm:p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono text-[#2C6214]">
                    {activeItem.category} · {activeItem.location}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0D221B]">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 items-center justify-center border border-[#0D221B]/20 text-[#0D221B] hover:bg-[#ECEFE9] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                >
                  <EditorialImage
                    src={activeItem.imageUrl}
                    alt={activeItem.imageAlt}
                    aspectClass="aspect-[16/10]"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[#4C5A54] max-w-xl">{activeItem.description}</p>
                {visibleEvents.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (prev) =>
                            prev === null
                              ? 0
                              : (prev - 1 + visibleEvents.length) % visibleEvents.length
                        )
                      }
                      aria-label="Previous plate"
                      className="flex h-10 w-10 items-center justify-center border border-[#0D221B]/25 text-[#0D221B] hover:bg-white cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % visibleEvents.length
                        )
                      }
                      aria-label="Next plate"
                      className="flex h-10 w-10 items-center justify-center border border-[#0D221B]/25 text-[#0D221B] hover:bg-white cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
