import { PageBanner } from '../components/PageBanner';
import { ResearchSection } from '../components/ResearchSection';
import { GuidanceSection } from '../components/GuidanceSection';
import { NextChapterNav } from '../components/NextChapterNav';

export function Research() {
  return (
    <>
      <PageBanner
        kicker="Inquiry & Doctoral Supervision"
        title="Research & Ph.D. Guidance"
        subtitle="Scholarly investigation in Banking, Financial Management, Direct Taxation, Wealth-Tech Literacy, and Doctoral Research Mentorship."
        meta="12 Doctoral Scholars · 4 Research Domains"
      />

      <section className="border-b border-[#0D221B]/12 bg-[#F7F8F6] py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#2C6214]">
              Subject Expertise
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0D221B]">
              Core Research Domains &amp; Collaborative Themes
            </h2>
          </div>
          <ResearchSection />
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#2C6214]">
              University Supervision Registry
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0D221B]">
              Doctoral Guidance: Completed &amp; Ongoing
            </h2>
          </div>
          <GuidanceSection />
        </div>
      </section>
      <NextChapterNav />
    </>
  );
}
