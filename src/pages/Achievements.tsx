import { PageBanner } from '../components/PageBanner';
import { AchievementGrid } from '../components/AchievementGrid';
import { NextChapterNav } from '../components/NextChapterNav';
import { achievementsList } from '../data/achievements';

export function Achievements() {
  return (
    <>
      <PageBanner
        kicker="Recognitions & Memberships"
        title="Awards & Institutional Achievements"
        subtitle="University doctoral guide recognition, NAAC institutional stewardship, multi-volume textbook authorship, and academic service."
        meta={`${achievementsList.length} Recognition & Governance Records`}
      />

      <section className="bg-[#F7F8F6] py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <AchievementGrid expandable={false} />
        </div>
      </section>
      <NextChapterNav />
    </>
  );
}
