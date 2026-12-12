import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { profileData } from '../data/profile';
import { useCvModal } from './CvPreviewModal';
import { scrollToSection } from '../utils/scrollToSection';
import { EASE_EDITORIAL, viewportOnce } from '../utils/motion';

const primaryFooterSections = [
  { id: 'overview', label: 'Overview', route: '/' },
  { id: 'biography', label: 'Mission & Biography', route: '/about' },
  { id: 'qualifications', label: 'Qualifications', route: '/academic-journey' },
  { id: 'leadership', label: 'Leadership', route: '/leadership' },
  { id: 'research', label: 'Research & Ph.D.', route: '/research' },
];

const secondaryFooterSections = [
  { id: 'publications', label: 'Books & Publications', route: '/publications' },
  { id: 'honors', label: 'Honors & Distinctions', route: '/achievements' },
  { id: 'gallery', label: 'Activities Gallery', route: '/gallery' },
  { id: 'contact', label: 'Correspondence', route: '/contact' },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const { openCvModal } = useCvModal();

  const handleJump = (id: string) => {
    if (window.location.pathname === '/') {
      scrollToSection(id);
    } else {
      window.location.assign(`/#${id}`);
    }
  };

  return (
    <footer className="border-t border-[#BFE84C]/30 bg-[#081712] text-[#F7F8F6]">
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          {/* Identity Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-[#BFE84C]/65 bg-[#0D221B] font-serif text-sm font-semibold text-[#BFE84C]">
                {profileData.monogram}
              </span>
              <div>
                <p className="font-serif text-xl font-semibold text-[#F7F8F6]">
                  {profileData.fullName}
                </p>
                <p className="text-xs text-[#D3F472]">{profileData.primaryDesignation}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F7F8F6]/80 tracking-[0.01em]">
              {profileData.footerStatement}
            </p>
            <div className="mt-6">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={openCvModal}
                className="inline-flex items-center gap-2 border border-[#BFE84C]/60 bg-[#0D221B] px-4 py-2 text-xs font-medium text-[#F7F8F6] hover:bg-[#BFE84C] hover:text-[#081712] hover:border-[#BFE84C] transition-colors cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Preview &amp; Download CV</span>
              </motion.button>
            </div>
          </div>

          {/* Quick Monograph & Chapter Navigation */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#D3F472]">
              Portfolio Chapters
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              <div className="space-y-2.5">
                {primaryFooterSections.map((item) => (
                  <Link
                    key={item.id}
                    to={item.route}
                    onClick={(e) => {
                      if (window.location.pathname === '/') {
                        e.preventDefault();
                        handleJump(item.id);
                      }
                    }}
                    className="block text-left text-[#F7F8F6]/80 hover:text-[#BFE84C] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="space-y-2.5">
                {secondaryFooterSections.map((item) => (
                  <Link
                    key={item.id}
                    to={item.route}
                    onClick={(e) => {
                      if (window.location.pathname === '/') {
                        e.preventDefault();
                        handleJump(item.id);
                      }
                    }}
                    className="block text-left text-[#F7F8F6]/80 hover:text-[#BFE84C] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Institutional Coordinates */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#D3F472]">
              Institutional Affiliation
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#F7F8F6]/80">
              {profileData.contact.institutionalAddress}
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-[#F7F8F6]/75 font-mono">
              <p>Email · {profileData.contact.officialEmail.value}</p>
              <p>Tel · {profileData.contact.officePhone.value}</p>
            </div>
          </div>
        </motion.div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F7F8F6]/15 pt-6 text-xs text-[#F7F8F6]/75 md:flex-row md:items-center md:justify-between">
          <p className="tabular-nums">
            &copy; {currentYear} {profileData.fullName}. Academic Leadership Portfolio (Sample Portfolio Template). All illustrative content.
          </p>
          <p className="flex flex-wrap items-center gap-1.5">
            <span>Designed by</span>
            <a
              href="https://dypcoeiincubationcentre.com/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#D3F472] underline decoration-[#BFE84C] underline-offset-4 hover:text-white hover:decoration-white transition-colors"
            >
              Incubation Centre
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
