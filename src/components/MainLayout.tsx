import { ReactNode, useEffect } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { ReadingProgress } from './ReadingProgress';
import { BackToTop } from './BackToTop';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  useEffect(() => {
    document.title = 'Prof. (Dr.) Arvind K. Sharma | Academic Leadership Portfolio';
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute(
        'content',
        'Executive academic leadership portfolio of Prof. (Dr.) Arvind K. Sharma — Director & Chairperson, Institutional Quality Council at NIMG Pune, and Approved Ph.D. Research Guide.'
      );
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F6] text-[#111916]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#0D221B] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#BFE84C] focus:ring-2 focus:ring-[#BFE84C]"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <ReadingProgress />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
