import { PageBanner } from '../components/PageBanner';
import { BooksMonographShelf, PublicationList } from '../components/PublicationList';
import { NextChapterNav } from '../components/NextChapterNav';
import { publicationsCatalog } from '../data/publications';

export function Publications() {
  const bookCount = publicationsCatalog.filter((p) => p.category === 'Book').length;

  return (
    <>
      <PageBanner
        kicker="Bibliographic Archive"
        title="Publications & Authored Volumes"
        subtitle="Comprehensive catalog of published commerce and management textbooks alongside peer-reviewed journal articles and conference proceedings."
        meta={`${bookCount} Published Books · ${publicationsCatalog.length} Featured Entries`}
      />

      <section className="border-b border-[#0D221B]/12 bg-[#FFFFFF] py-14 sm:py-16">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2C6214]">
              Featured Curriculum Monographs
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0D221B]">
              Authored Books &amp; Textbooks
            </h2>
          </div>
          <BooksMonographShelf limit={3} />
        </div>
      </section>

      <section className="bg-[#F7F8F6] py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <PublicationList isPreview={false} />
        </div>
      </section>
      <NextChapterNav />
    </>
  );
}
