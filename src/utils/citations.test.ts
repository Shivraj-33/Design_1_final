import test from 'node:test';
import assert from 'node:assert/strict';
import { publicationsCatalog } from '../data/publications';
import {
  filterPublications,
  formatApaCitation,
  formatBibtexCitation,
  validateContactForm,
} from './citations';

test('formatApaCitation outputs standard APA 7th structure with identifier', () => {
  const book = publicationsCatalog[0];
  const citation = formatApaCitation(book);
  assert.match(citation, /Prof\. \(Dr\.\) A\. K\. Sharma/);
  assert.match(citation, /\(2023\)\./);
  assert.match(citation, /ISBN: 978-93-81420-11-4\./);
});

test('formatBibtexCitation uses @book, @article, and @inproceedings appropriately', () => {
  const book = publicationsCatalog.find((p) => p.category === 'Book')!;
  const journal = publicationsCatalog.find((p) => p.category === 'Journal')!;
  const conf = publicationsCatalog.find((p) => p.category === 'Conference')!;

  const bookBib = formatBibtexCitation(book);
  assert.ok(bookBib.startsWith('@book{'));
  assert.match(bookBib, /publisher = \{/);
  assert.match(bookBib, /isbn = \{/);

  const journalBib = formatBibtexCitation(journal);
  assert.ok(journalBib.startsWith('@article{'));
  assert.match(journalBib, /journal = \{/);
  assert.match(journalBib, /doi = \{/);

  const confBib = formatBibtexCitation(conf);
  assert.ok(confBib.startsWith('@inproceedings{'));
  assert.match(confBib, /booktitle = \{/);
  assert.match(confBib, /note = \{Proceedings:/);
});

test('filterPublications filters by category, search query, and limit', () => {
  const journals = filterPublications(publicationsCatalog, { category: 'Journal' });
  assert.equal(journals.length, 2);
  assert.ok(journals.every((p) => p.category === 'Journal'));

  const wealthTech = filterPublications(publicationsCatalog, { searchQuery: 'Wealth-Tech' });
  assert.equal(wealthTech.length, 1);
  assert.equal(wealthTech[0]?.id, 'journal-wealth-tech-2024');

  const isbnMatch = filterPublications(publicationsCatalog, { searchQuery: '978-93-81420-08-4' });
  assert.equal(isbnMatch.length, 1);
  assert.equal(isbnMatch[0]?.id, 'direct-taxation-2021');

  const limited = filterPublications(publicationsCatalog, { limit: 3 });
  assert.equal(limited.length, 3);
});

test('validateContactForm rejects invalid inputs and accepts complete inquiry', () => {
  const bad = validateContactForm({
    fullName: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.ok(bad.fullName);
  assert.ok(bad.email);
  assert.ok(bad.subject);
  assert.ok(bad.message);

  const good = validateContactForm({
    fullName: 'Dr. Meera Kulkarni',
    email: 'meera@university.edu',
    subject: 'Keynote Invitation',
    message: 'We would be honored to invite Prof. Sharma to our annual finance symposium.',
  });
  assert.deepEqual(good, {});
});
