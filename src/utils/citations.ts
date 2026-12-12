import type { PublicationCategory, PublicationItem } from '../data/publications';

export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactFormValues, string>>;

export function formatApaCitation(pub: PublicationItem): string {
  return `${pub.authors} (${pub.year}). ${pub.title}. ${pub.venue}. ${pub.identifierLabel}: ${pub.identifierValue}.`;
}

export function formatBibtexCitation(pub: PublicationItem): string {
  const entryType =
    pub.category === 'Book' ? 'book' : pub.category === 'Journal' ? 'article' : 'inproceedings';
  const venueField =
    pub.category === 'Book'
      ? `  publisher = {${pub.venue}},`
      : pub.category === 'Journal'
      ? `  journal = {${pub.venue}},`
      : `  booktitle = {${pub.venue}},`;
  const idField =
    pub.identifierLabel === 'ISBN'
      ? `  isbn = {${pub.identifierValue}}`
      : pub.identifierLabel === 'DOI'
      ? `  doi = {${pub.identifierValue}}`
      : `  note = {${pub.identifierLabel}: ${pub.identifierValue}}`;

  return `@${entryType}{sharma_${pub.year}_${pub.id.replace(/[^a-z0-9]/gi, '_')},\n  author = {${pub.authors}},\n  title = {${pub.title}},\n  year = {${pub.year}},\n${venueField}\n${idField}\n}`;
}

export interface FilterPublicationsOptions {
  category?: 'All' | PublicationCategory;
  searchQuery?: string;
  excludeCategory?: PublicationCategory;
  limit?: number;
}

export function filterPublications(
  catalog: PublicationItem[],
  options: FilterPublicationsOptions = {}
): PublicationItem[] {
  const {
    category = 'All',
    searchQuery = '',
    excludeCategory,
    limit,
  } = options;
  const query = searchQuery.trim().toLowerCase();

  const filtered = catalog.filter((item) => {
    if (excludeCategory && item.category === excludeCategory) {
      return false;
    }
    const matchesCategory = category === 'All' || item.category === category;
    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.authors.toLowerCase().includes(query) ||
      item.venue.toLowerCase().includes(query) ||
      item.identifierValue.toLowerCase().includes(query) ||
      String(item.year).includes(query);
    return matchesCategory && matchesQuery;
  });

  return typeof limit === 'number' ? filtered.slice(0, limit) : filtered;
}

export function validateContactForm(values: ContactFormValues): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (minimum 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please provide a concise subject.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}
