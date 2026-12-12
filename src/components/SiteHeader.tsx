import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronRight, FileText, Menu, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { useCvModal } from './CvPreviewModal';
import { scrollToSection } from '../utils/scrollToSection';
import { EASE_EDITORIAL } from '../utils/motion';

const primaryNavSections = [
  { id: 'biography', label: 'Biography', route: '/about' },
  { id: 'leadership', label: 'Leadership', route: '/leadership' },
  { id: 'research', label: 'Research', route: '/research' },
  { id: 'publications', label: 'Publications', route: '/publications' },
];

const allSectionDirectory = [
  {
    id: 'overview',
    num: '00',
    label: 'Executive Overview',
    summary: 'Portrait showcase, credentials, and key scholarly highlights',
    route: '/',
  },
  {
    id: 'biography',
    num: '01',
    label: 'Mission & Biography',
    summary: 'Strategic mandates, pedagogical credo, and academic philosophies',
    route: '/about',
  },
  {
    id: 'qualifications',
    num: '02',
    label: 'Academic Qualifications',
    summary: 'Doctoral, postgraduate, and quality assurance credentials',
    route: '/academic-journey',
  },
  {
    id: 'leadership',
    num: '03',
    label: 'Institutional Leadership',
    summary: 'Executive directorship, governance pillars, and committees',
    route: '/leadership',
  },
  {
    id: 'impact',
    num: '04',
    label: 'Scholarly Impact',
    summary: 'Quantitative career metrics across research and publishing',
    route: '/#impact',
  },
  {
    id: 'research',
    num: '05',
    label: 'Research & Ph.D. Guidance',
    summary: 'Interactive research domains and doctoral supervision registry',
    route: '/research',
  },
  {
    id: 'publications',
    num: '06',
    label: 'Books & Publications',
    summary: 'ISBN monograph shelf, searchable archive, and APA/BibTeX tools',
    route: '/publications',
  },
  {
    id: 'honors',
    num: '07',
    label: 'Honors & Distinctions',
    summary: 'Awards, fellowships, and inspectable certificate lightbox',
    route: '/achievements',
  },
  {
    id: 'gallery',
    num: '08',
    label: 'Activities Gallery',
    summary: 'Filterable plates of symposia, seminars, and academic events',
    route: '/gallery',
  },
  {
    id: 'contact',
    num: '09',
    label: 'Correspondence',
    summary: 'Institutional office coordinates and direct inquiry form',
    route: '/contact',
  },
];

const routeToSectionMap: Record<string, string> = {
  '/': 'overview',
  '/about': 'biography',
  '/academic-journey': 'qualifications',
  '/leadership': 'leadership',
  '/research': 'research',
  '/publications': 'publications',
  '/achievements': 'honors',
  '/gallery': 'gallery',
  '/contact': 'contact',
};

export function SiteHeader() {
  const { openCvModal } = useCvModal();
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('overview');

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveSection(routeToSectionMap[location.pathname] ?? 'overview');
      return;
    }

    const sectionIds = allSectionDirectory.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -60% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setDrawerOpen(false);
    if (isHome) {
      scrollToSection(sectionId);
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const handleOpenChapterRoute = (route: string) => {
    setDrawerOpen(false);
    navigate(route);
  };

  const isDrawerSectionActive = [
    'qualifications',
    'impact',
    'honors',
    'gallery',
  ].includes(activeSection);

  const normalizedActiveNav =
    activeSection === 'qualifications'
      ? 'biography'
      : activeSection === 'impact'
      ? 'leadership'
      : activeSection;

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#0D221B]/15 bg-[#F7F8F6]/88 backdrop-blur-md shadow-[0_8px_32px_rgba(8,23,18,0.07)]'
            : 'border-[#0D221B]/10 bg-[#F7F8F6]'
        }`}
      >
        <div className="mx-auto flex h-14 lg:h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('overview')}
            className="group flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D221B]"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-[#BFE84C]/80 bg-[#0D221B] font-serif text-xs font-semibold tracking-wider text-[#BFE84C] transition-colors group-hover:bg-[#15352B]">
              {profileData.monogram}
            </span>
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#0D221B]">
              {profileData.shortName}
            </span>
          </button>

          {/* Zone 2: 5 Single-Line Navigation Links (Desktop) */}
          <nav
            aria-label="Primary Portfolio Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#111916]"
          >
            {primaryNavSections.map((item) => {
              const active = normalizedActiveNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D221B] ${
                    active
                      ? 'text-[#0D221B] font-semibold'
                      : 'text-[#4C5A54] hover:text-[#0D221B]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-scrollspy-underline"
                      aria-hidden="true"
                      transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2C6214]"
                    />
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="academic-directory-drawer"
              className={`relative inline-flex items-center gap-1.5 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D221B] ${
                isDrawerSectionActive
                  ? 'text-[#0D221B] font-semibold'
                  : 'text-[#4C5A54] hover:text-[#0D221B]'
              }`}
            >
              <span>Directory</span>
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              {isDrawerSectionActive && (
                <motion.span
                  layoutId="nav-scrollspy-underline"
                  aria-hidden="true"
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2C6214]"
                />
              )}
            </button>
          </nav>

          {/* Zone 3: Single Primary Action / Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden lg:inline-flex items-center gap-2 bg-[#0D221B] px-4 py-2 text-xs font-medium tracking-wide text-[#F7F8F6] transition-all duration-150 hover:bg-[#BFE84C] hover:text-[#081712] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6214]"
            >
              <span>Correspondence</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open section directory"
              aria-expanded={drawerOpen}
              aria-controls="academic-directory-drawer"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center border border-[#0D221B]/20 text-[#0D221B] hover:bg-[#ECEFE9] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Monograph & Chapter Directory Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio Section Directory"
            id="academic-directory-drawer"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#081712]/65 backdrop-blur-xs"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-[#0D221B]/15 bg-[#F7F8F6] p-6 sm:p-8 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#0D221B]/12 pb-5">
                  <div>
                    <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#2C6214]">
                      Monograph Chapter Index
                    </p>
                    <p className="mt-1 font-serif text-2xl font-semibold text-[#0D221B]">
                      {profileData.fullName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close section directory"
                    className="flex h-10 w-10 items-center justify-center border border-[#0D221B]/20 text-[#111916] hover:bg-[#ECEFE9] transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav
                  aria-label="Complete Single-Page Directory"
                  className="mt-5 divide-y divide-[#0D221B]/10"
                >
                  {allSectionDirectory.map((sec, idx) => {
                    const active = activeSection === sec.id;
                    return (
                      <motion.div
                        key={sec.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.22, delay: idx * 0.025, ease: EASE_EDITORIAL }}
                        className="flex items-center justify-between gap-2 py-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => handleNavClick(sec.id)}
                          className={`group flex flex-1 items-center justify-between py-1 text-left transition-colors cursor-pointer ${
                            active
                              ? 'text-[#2C6214]'
                              : 'text-[#111916] hover:text-[#0D221B]'
                          }`}
                        >
                          <div className="pr-3">
                            <div className="flex items-baseline gap-2.5">
                              <span className="font-mono text-[11px] text-[#2C6214] tabular-nums">
                                {sec.num}
                              </span>
                              <span className="font-serif text-lg font-semibold">
                                {sec.label}
                              </span>
                            </div>
                            <span className="block text-xs text-[#4C5A54] mt-0.5 pl-6">
                              {sec.summary}
                            </span>
                          </div>
                          <ChevronRight
                            className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                              active ? 'text-[#2C6214]' : 'text-[#4C5A54]'
                            }`}
                          />
                        </button>

                        {!sec.route.includes('#') && sec.route !== '/' && (
                          <button
                            type="button"
                            onClick={() => handleOpenChapterRoute(sec.route)}
                            className="shrink-0 border border-[#0D221B]/15 bg-white px-2.5 py-1 text-[11px] font-mono text-[#0D221B] hover:border-[#2C6214] hover:text-[#2C6214] transition-colors cursor-pointer whitespace-nowrap"
                            aria-label={`Open dedicated ${sec.label} page`}
                          >
                            Page
                          </button>
                        )}
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-8 border-t border-[#0D221B]/12 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    openCvModal();
                  }}
                  className="flex w-full items-center justify-center gap-2 bg-[#0D221B] px-5 py-3 text-sm font-medium text-[#F7F8F6] hover:bg-[#BFE84C] hover:text-[#081712] transition-colors cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Preview &amp; Download CV</span>
                </button>
                <p className="mt-3 text-center text-xs text-[#4C5A54]">
                  {profileData.primaryInstitution} · Pune
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
