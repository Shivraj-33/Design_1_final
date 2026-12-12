import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Download, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { educationTimeline } from '../data/education';
import { leadershipExperience, phdGuidanceRecords } from '../data/experience';
import { publicationsCatalog } from '../data/publications';
import { downloadAcademicCvPdf } from '../utils/generateCvPdf';
import { EASE_EDITORIAL } from '../utils/motion';

interface CvModalContextValue {
  openCvModal: () => void;
  closeCvModal: () => void;
}

const CvModalContext = createContext<CvModalContextValue | null>(null);

export function useCvModal(): CvModalContextValue {
  const ctx = useContext(CvModalContext);
  if (!ctx) {
    throw new Error('useCvModal must be used inside CvModalProvider');
  }
  return ctx;
}

export function CvModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const openCvModal = () => setIsOpen(true);
  const closeCvModal = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleDownloadPdf = () => {
    downloadAcademicCvPdf();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2400);
  };

  return (
    <CvModalContext.Provider value={{ openCvModal, closeCvModal }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
          >
            <div
              className="fixed inset-0 bg-[#081712]/75 backdrop-blur-[2px]"
              onClick={closeCvModal}
            />

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.985 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col border border-[#0D221B]/20 bg-[#F7F8F6] shadow-2xl"
            >
              {/* Modal Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0D221B]/15 bg-white px-5 py-4 sm:px-8">
                <div>
                  <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#2C6214]">
                    Executive Dossier
                  </p>
                  <h2
                    id="cv-modal-title"
                    className="font-serif text-xl sm:text-2xl font-semibold text-[#0D221B]"
                  >
                    Academic Curriculum Vitae
                  </h2>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-2 bg-[#0D221B] px-4 py-2 text-xs font-medium text-[#F7F8F6] hover:bg-[#BFE84C] hover:text-[#081712] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {downloaded ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{downloaded ? 'CV Downloaded (PDF)' : 'Download PDF'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={closeCvModal}
                    aria-label="Close Curriculum Vitae preview"
                    className="flex h-9 w-9 items-center justify-center border border-[#0D221B]/20 text-[#111916] hover:bg-[#ECEFE9] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Printable CV Document Sheet */}
              <div className="overflow-y-auto p-5 sm:p-8">
                <article
                  id="cv-print-sheet"
                  className="mx-auto max-w-3xl border border-[#0D221B]/15 bg-white p-7 sm:p-11 text-[#111916]"
                >
                  <header className="border-b-2 border-[#0D221B] pb-5">
                    <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#2C6214]">
                      Curriculum Vitae · Academic Leadership Profile
                    </p>
                    <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0D221B]">
                      {profileData.fullName}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#15352B]">
                      {profileData.primaryDesignation} — {profileData.primaryInstitution}
                    </p>
                    <p className="mt-1 text-xs text-[#4C5A54]">
                      {profileData.institutionLocation} · {profileData.contact.officialEmail.value} ·{' '}
                      {profileData.contact.officePhone.value}
                    </p>
                  </header>

                  <section className="mt-6">
                    <h4 className="border-b border-[#0D221B]/15 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0D221B]">
                      Academic Qualifications
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm">
                      {educationTimeline.map((edu) => (
                        <li key={edu.id} className="flex flex-wrap justify-between gap-2">
                          <span>
                            <strong className="text-[#0D221B]">{edu.degree}</strong> ({edu.specialization}) —{' '}
                            <span className="text-[#4C5A54]">{edu.institution}</span>
                          </span>
                          <span className="font-mono text-xs text-[#2C6214] tabular-nums">
                            {edu.period}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="mt-7">
                    <h4 className="border-b border-[#0D221B]/15 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0D221B]">
                      Institutional Leadership &amp; Experience
                    </h4>
                    <div className="mt-3 space-y-4 text-sm">
                      {leadershipExperience.map((role) => (
                        <div key={role.id}>
                          <div className="flex flex-wrap justify-between gap-2">
                            <strong className="text-[#0D221B]">{role.position}</strong>
                            <span className="font-mono text-xs text-[#2C6214] tabular-nums">
                              {role.duration}
                            </span>
                          </div>
                          <p className="text-xs text-[#4C5A54]">
                            {role.organization} · {role.location}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="mt-7">
                    <h4 className="border-b border-[#0D221B]/15 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0D221B]">
                      Selected Publications
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm">
                      {publicationsCatalog.slice(0, 5).map((pub) => (
                        <li key={pub.id}>
                          <em className="font-medium text-[#0D221B]">{pub.title}</em> ({pub.year}) —{' '}
                          {pub.authors} · {pub.venue} ·{' '}
                          <span className="font-mono text-xs text-[#4C5A54] tabular-nums">
                            {pub.identifierLabel}: {pub.identifierValue}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="mt-7">
                    <h4 className="border-b border-[#0D221B]/15 pb-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0D221B]">
                      Doctoral Research Supervision
                    </h4>
                    <ul className="mt-3 space-y-1.5 text-sm">
                      {phdGuidanceRecords.map((scholar) => (
                        <li key={scholar.id} className="flex flex-wrap justify-between gap-2">
                          <span>
                            <strong className="text-[#0D221B]">{scholar.scholarName}</strong> —{' '}
                            <span className="text-[#4C5A54]">{scholar.topic}</span>
                          </span>
                          <span className="font-mono text-xs text-[#2C6214] tabular-nums">
                            {scholar.status} · {scholar.yearOrStage}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </article>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </CvModalContext.Provider>
  );
}
