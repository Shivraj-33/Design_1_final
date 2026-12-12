import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, ExternalLink, Search, X } from 'lucide-react';
import {
  publicationsCatalog,
  type PublicationCategory,
  type PublicationItem,
} from '../data/publications';
import {
  filterPublications,
  formatApaCitation,
  formatBibtexCitation,
} from '../utils/citations';
import { EASE_EDITORIAL, viewportOnce } from '../utils/motion';

interface PublicationListProps {
  isPreview?: boolean;
  limit?: number;
  excludeCategory?: PublicationCategory;
}

const categoryTabs: { label: string; value: 'All' | PublicationCategory }[] = [
  { label: 'All Works', value: 'All' },
  { label: 'Books & Textbooks', value: 'Book' },
  { label: 'Journal Articles', value: 'Journal' },
  { label: 'Conference Papers', value: 'Conference' },
];

export function BooksMonographShelf({ limit = 3 }: { limit?: number }) {
  const books = useMemo(
    () => publicationsCatalog.filter((p) => p.category === 'Book').slice(0, limit),
    [limit]
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyApa = async (pub: PublicationItem) => {
    try {
      await navigator.clipboard.writeText(formatApaCitation(pub));
      setCopiedId(pub.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === pub.id ? null : prev));
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 divide-y divide-[#0D221B]/12 border border-[#0D221B]/15 bg-[#F2F4F0] md:grid-cols-3 md:divide-y-0 md:divide-x">
      {books.map((book, idx) => (
        <motion.article
          key={book.id}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          viewport={viewportOnce}
          transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE_EDITORIAL }}
          className="group relative flex flex-col justify-between p-6 sm:p-7 transition-colors hover:bg-white"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[#2C6214] transition-all duration-300 group-hover:w-full"
          />
          <div>
            <div className="flex items-baseline justify-between gap-2 border-b border-[#0D221B]/10 pb-3">
              <span className="font-mono text-xs font-medium text-[#2C6214] tabular-nums">
                Vol. 0{idx + 1} · {book.year}
              </span>
              <span className="font-mono text-[11px] text-[#4C5A54] tabular-nums">
                {book.identifierLabel}: {book.identifierValue}
              </span>
            </div>
            <h3 className="mt-4 font-serif text-xl sm:text-2xl font-semibold text-[#0D221B] leading-snug group-hover:text-[#2C6214] transition-colors">
              {book.title}
            </h3>
            <p className="mt-2 text-xs font-medium text-[#15352B]">{book.venue}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#4C5A54]">{book.abstract}</p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#0D221B]/10 pt-4">
            <span className="text-xs text-[#4C5A54] truncate">{book.authors}</span>
            <button
              type="button"
              onClick={() => handleCopyApa(book)}
              className="inline-flex shrink-0 items-center gap-1.5 border border-[#0D221B]/20 bg-white px-2.5 py-1 text-xs font-medium text-[#0D221B] hover:border-[#2C6214] hover:text-[#2C6214] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedId === book.id ? (
                <>
                  <Check className="h-3 w-3 text-[#2C6214]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3 text-[#4C5A54]" aria-hidden="true" />
                  <span>Cite APA</span>
                </>
              )}
            </button>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

export function PublicationList({
  isPreview = false,
  limit = 4,
  excludeCategory,
}: PublicationListProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PublicationCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePublication, setActivePublication] = useState<PublicationItem | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!activePublication) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePublication(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePublication]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const filteredPublications = useMemo(
    () =>
      filterPublications(publicationsCatalog, {
        category: selectedCategory,
        searchQuery,
        excludeCategory,
        limit: isPreview ? limit : undefined,
      }),
    [excludeCategory, isPreview, limit, searchQuery, selectedCategory]
  );

  return (
    <div>
      {!isPreview && (
        <div className="mb-8 flex flex-col gap-4 border-b border-[#0D221B]/12 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter publications by category"
            className="flex flex-wrap items-center gap-1 bg-[#ECEFE9] p-1"
          >
            {categoryTabs.map((tab) => {
              const active = selectedCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.value)}
                  className={`relative px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#BFE84C]' : 'text-[#4C5A54] hover:text-[#0D221B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pub-filter-active"
                      aria-hidden="true"
                      transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                      className="absolute inset-0 bg-[#0D221B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4C5A54]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, publisher, ISBN..."
                aria-label="Search publications by title, author, publisher, or ISBN"
                className="w-full border border-[#0D221B]/20 bg-white py-2 pl-9 pr-3 text-sm text-[#111916] placeholder:text-[#4C5A54]/75 focus:border-[#2C6214] focus:outline-none"
              />
            </div>
            <span className="hidden sm:inline font-mono text-xs text-[#4C5A54] tabular-nums whitespace-nowrap">
              {filteredPublications.length}{' '}
              {filteredPublications.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>
        </div>
      )}

      {filteredPublications.length === 0 ? (
        <div className="border border-[#0D221B]/12 bg-white p-10 text-center">
          <p className="font-serif text-xl text-[#0D221B]">
            No publications matched your filter criteria.
          </p>
          <p className="mt-2 text-sm text-[#4C5A54]">
            Clear the search term or select &ldquo;All Works&rdquo; to browse the complete archive.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 border border-[#0D221B] px-4 py-2 text-xs font-medium text-[#0D221B] hover:bg-[#0D221B] hover:text-[#BFE84C] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#0D221B]/12 border-y border-[#0D221B]/12 bg-white">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredPublications.map((pub, idx) => {
              const apaKey = `${pub.id}-apa`;
              const bibKey = `${pub.id}-bib`;
              return (
                <motion.article
                  key={pub.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(idx * 0.025, 0.14),
                    ease: EASE_EDITORIAL,
                  }}
                  className="group relative grid grid-cols-1 gap-4 p-6 transition-colors hover:bg-[#F2F4F0] sm:p-7 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-2">
                    <p className="font-mono text-sm font-medium text-[#2C6214] tabular-nums">
                      {pub.year}
                    </p>
                    <p className="mt-0.5 text-xs uppercase tracking-wider text-[#4C5A54]">
                      {pub.category}
                    </p>
                  </div>

                  <div className="lg:col-span-6">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0D221B] group-hover:text-[#2C6214] transition-colors">
                      {pub.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#111916]/85">{pub.authors}</p>
                    <p className="mt-1.5 text-xs text-[#4C5A54] font-mono tabular-nums">
                      {pub.venue} <span aria-hidden="true">·</span> {pub.identifierLabel}:{' '}
                      {pub.identifierValue}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 lg:col-span-4 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopy(apaKey, formatApaCitation(pub))}
                      className="inline-flex items-center gap-1.5 border border-[#0D221B]/20 bg-[#F2F4F0] px-3 py-1.5 text-xs font-medium text-[#111916] hover:border-[#2C6214] hover:text-[#2C6214] transition-colors whitespace-nowrap cursor-pointer"
                      title="Copy APA 7th citation"
                    >
                      {copiedKey === apaKey ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#2C6214]" aria-hidden="true" />
                          <span>Copied APA</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#4C5A54]" aria-hidden="true" />
                          <span>APA</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(bibKey, formatBibtexCitation(pub))}
                      className="inline-flex items-center gap-1.5 border border-[#0D221B]/20 bg-[#F2F4F0] px-3 py-1.5 text-xs font-medium text-[#111916] hover:border-[#2C6214] hover:text-[#2C6214] transition-colors whitespace-nowrap cursor-pointer"
                      title="Copy BibTeX citation"
                    >
                      {copiedKey === bibKey ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#2C6214]" aria-hidden="true" />
                          <span>Copied BibTeX</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#4C5A54]" aria-hidden="true" />
                          <span>BibTeX</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setActivePublication(pub)}
                      className="border border-[#0D221B] px-3.5 py-1.5 text-xs font-medium text-[#0D221B] hover:bg-[#0D221B] hover:text-[#BFE84C] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Dossier
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Publication Dossier Modal */}
      <AnimatePresence>
        {activePublication && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="publication-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#081712]/70 backdrop-blur-xs"
              onClick={() => setActivePublication(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="relative z-10 w-full max-w-2xl border border-[#0D221B]/20 bg-[#F7F8F6] p-6 sm:p-9 shadow-xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#0D221B]/12 pb-5">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#2C6214] tabular-nums">
                    {activePublication.category} · {activePublication.year}
                  </p>
                  <h3
                    id="publication-modal-title"
                    className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#0D221B]"
                  >
                    {activePublication.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePublication(null)}
                  aria-label="Close publication details"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#0D221B]/20 text-[#111916] hover:bg-[#ECEFE9] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-b border-[#0D221B]/12 pb-6 sm:grid-cols-2 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#4C5A54]">Authors</dt>
                  <dd className="mt-1 font-medium text-[#111916]">{activePublication.authors}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#4C5A54]">
                    Publisher / Venue
                  </dt>
                  <dd className="mt-1 font-medium text-[#111916]">{activePublication.venue}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#4C5A54]">
                    {activePublication.identifierLabel}
                  </dt>
                  <dd className="mt-1 font-mono text-[#2C6214] tabular-nums">
                    {activePublication.identifierValue}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#4C5A54]">
                    Publication Status
                  </dt>
                  <dd className="mt-1 text-[#111916]">Peer-Reviewed Academic Record</dd>
                </div>
              </dl>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-wider text-[#4C5A54]">Scope &amp; Summary</p>
                <p className="mt-2 text-sm leading-relaxed text-[#111916]/90">
                  {activePublication.abstract}
                </p>
              </div>

              <div className="mt-6 border border-[#0D221B]/12 bg-white p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#4C5A54]">
                    Formatted Citation (APA 7th)
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy('modal-apa', formatApaCitation(activePublication))
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#2C6214] hover:underline cursor-pointer"
                    >
                      {copiedKey === 'modal-apa' ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied APA</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy APA</span>
                        </>
                      )}
                    </button>
                    <span className="text-[#4C5A54]/40">|</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy('modal-bib', formatBibtexCitation(activePublication))
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#2C6214] hover:underline cursor-pointer"
                    >
                      {copiedKey === 'modal-bib' ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied BibTeX</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy BibTeX</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#111916]/85">
                  {formatApaCitation(activePublication)}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={activePublication.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0D221B] px-5 py-2.5 text-xs font-medium text-[#F7F8F6] hover:bg-[#BFE84C] hover:text-[#081712] transition-colors"
                >
                  <span>Open Bibliographic Lookup</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setActivePublication(null)}
                  className="border border-[#0D221B]/25 px-5 py-2.5 text-xs font-medium text-[#111916] hover:bg-white transition-colors cursor-pointer"
                >
                  Close Dossier
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
