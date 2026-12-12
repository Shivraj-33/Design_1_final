import { PageBanner } from '../components/PageBanner';
import { EducationTimeline } from '../components/EducationTimeline';
import { NextChapterNav } from '../components/NextChapterNav';
import { professionalDevelopment } from '../data/education';

export function AcademicJourney() {
  return (
    <>
      <PageBanner
        kicker="Qualifications & Training"
        title="Academic Journey"
        subtitle="Chronological progression across commerce, management, research methodology, and doctoral scholarship in Banking and Finance."
        meta="Ph.D. · M.Phil. · M.B.A. · M.Com. · B.Com."
      />

      <section className="border-b border-[#0D221B]/12 bg-[#F7F8F6] py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#2C6214]">
              Chronological Record
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0D221B]">
              Academic Degrees &amp; Qualifications
            </h2>
          </div>
          <EducationTimeline />
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#2C6214]">
              Continuous Academic Service
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0D221B]">
              Professional Development &amp; Quality Assurance
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {professionalDevelopment.map((item) => (
              <article
                key={item.id}
                className="border border-[#0D221B]/12 bg-[#F2F4F0] p-6 sm:p-7 transition-colors hover:border-[#2C6214]/50"
              >
                <p className="text-xs font-mono text-[#2C6214]">{item.category}</p>
                <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#0D221B]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4C5A54]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <NextChapterNav />
    </>
  );
}
