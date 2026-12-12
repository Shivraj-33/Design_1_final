import { PageBanner } from '../components/PageBanner';
import { CareerTimeline } from '../components/CareerTimeline';
import { NextChapterNav } from '../components/NextChapterNav';

const institutionalPillars = [
  {
    number: '01',
    title: 'Directorate & Institutional Strategy',
    description:
      'Guiding academic operations, faculty mentoring, student placement readiness, and industry advisory engagement.',
  },
  {
    number: '02',
    title: 'Quality Council & Accreditation',
    description:
      'Chairing the Institutional Quality Council to align curriculum documentation, research metrics, and student progression with national benchmarks.',
  },
  {
    number: '03',
    title: 'Doctoral & Examination Governance',
    description:
      'Serving as Ph.D. Selection Committee Chairperson, Subject Expert, Paper Setter, and Moderator upholding academic standards.',
  },
];

export function Leadership() {
  return (
    <>
      <PageBanner
        kicker="Governance & Administration"
        title="Institutional Leadership"
        subtitle="Executive academic directorship, quality council stewardship, and university doctoral committee governance."
        meta="14+ Years Executive Academic Leadership"
      />

      <section className="border-b border-[#0D221B]/12 bg-[#FFFFFF] py-14 sm:py-16">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {institutionalPillars.map((pillar) => (
              <article
                key={pillar.number}
                className="border border-[#0D221B]/12 bg-[#F2F4F0] p-6 sm:p-7 transition-colors hover:border-[#2C6214]/50"
              >
                <p className="font-mono text-xs text-[#2C6214] tabular-nums">
                  {pillar.number}. Governance Pillar
                </p>
                <h2 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#0D221B]">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4C5A54]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8F6] py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#2C6214]">
              Executive Timeline
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0D221B]">
              Senior Academic &amp; Administrative Mandates
            </h2>
          </div>
          <CareerTimeline />
        </div>
      </section>
      <NextChapterNav />
    </>
  );
}
