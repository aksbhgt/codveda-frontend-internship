
// Pure helpers that turn loose Open Library data into safe display values.

export const toList = (value) =>
  Array.isArray(value)
    ? value.filter((item) => typeof item === 'string' && item.trim())
    : [];

export const unique = (values) => [...new Set(values)];

export function formatAuthors(authors, max = 2) {
  const names = toList(authors);

  if (!names.length) return 'Unknown author';
  if (names.length <= max) return names.join(', ');

  return `${names.slice(0, max).join(', ')} +${names.length - max} more`;
}

export const formatYear = (year) =>
  Number.isInteger(year) ? String(year) : 'Year unknown';

export function getCoverUrl(coverId, size = 'M') {
  if (!Number.isInteger(coverId) || coverId <= 0) return null;

  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg?default=false`;
}

export function extractWorkId(key) {
  const match = typeof key === 'string' ? key.match(/OL\d+W/) : null;
  return match ? match[0] : null;
}

// Descriptions arrive as a string or as { value: string }, with some Markdown.
export function getDescription(description) {
  const text = typeof description === 'string' ? description : description?.value;

  if (typeof text !== 'string') return '';

  return text
    .split(/\n-{5,}/)[0]
    .replace(/\(\[source\]\[?\d*\]?(\([^)]*\))?\)/gi, '')
    .replace(/^\s*\[\d+\]:.*$/gm, '')
    .replace(/\[([^\]]+)\](\([^)]*\)|\[\d+\])/g, '$1')
    .replace(/\*\*/g, '')
    .trim();
}

export function normalizeBook(doc) {
  const id = extractWorkId(doc?.key);

  if (!id) return null;

  return {
    id,
    title:
      typeof doc.title === 'string' && doc.title.trim()
        ? doc.title
        : 'Untitled',
    authors: toList(doc.author_name),
    year: Number.isInteger(doc.first_publish_year)
      ? doc.first_publish_year
      : null,
    coverId: Number.isInteger(doc.cover_i)
      ? doc.cover_i
      : Number.isInteger(doc.cover_id)
        ? doc.cover_id
        : null,
    publisher: toList(doc.publisher)[0] ?? '',
    subject: toList(doc.subject)[0] ?? '',
    subjects: toList(doc.subject),
  };
}

export function filterAndSort(books, { sort, yearFrom, yearTo }) {
  const from = Number.parseInt(yearFrom, 10);
  const to = Number.parseInt(yearTo, 10);

  const result = books.filter((book) => {
    if (Number.isNaN(from) && Number.isNaN(to)) return true;
    if (book.year === null) return false;

    return (
      (Number.isNaN(from) || book.year >= from) &&
      (Number.isNaN(to) || book.year <= to)
    );
  });

  if (sort === 'title') {
    result.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (sort === 'newest') {
    result.sort(
      (a, b) => (b.year ?? -Infinity) - (a.year ?? -Infinity),
    );
  }

  return result;
}
