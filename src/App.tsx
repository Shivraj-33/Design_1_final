/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { CvModalProvider } from './components/CvPreviewModal';
import { MainLayout } from './components/MainLayout';
import { PageTransition } from './components/Reveal';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { AcademicJourney } from './pages/AcademicJourney';
import { Leadership } from './pages/Leadership';
import { Research } from './pages/Research';
import { Publications } from './pages/Publications';
import { Achievements } from './pages/Achievements';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';
import { scrollToSection } from './utils/scrollToSection';

function AnimatedPortfolioRoutes() {
  const location = useLocation();
  const { pathname, hash } = location;

  useEffect(() => {
    if (hash) {
      const target = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        scrollToSection(target);
      }, 90);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <PageTransition key={pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academic-journey" element={<AcademicJourney />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/research" element={<Research />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CvModalProvider>
        <BrowserRouter>
          <MainLayout>
            <AnimatedPortfolioRoutes />
          </MainLayout>
        </BrowserRouter>
      </CvModalProvider>
    </MotionConfig>
  );
}
