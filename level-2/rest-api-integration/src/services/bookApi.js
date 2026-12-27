
// All Open Library communication lives here.
import {
  extractWorkId,
  getDescription,
  normalizeBook,
  toList,
  unique,
} from '../utils/bookHelpers.js';

const BASE_URL = 'https://openlibrary.org';
const FIELDS = 'key,title,author_name,cover_i,first_publish_year,publisher,subject';
export const RESULT_LIMIT = 40;
const TIMEOUT_MS = 20000;

const cache = new Map(); // Successful responses, kept for this browser session.

class ApiError extends Error {}

// More specific subject terms help distinguish genuinely relevant books
// from records that only have a broad category tag.
const SUBJECT_TERMS = {
  fiction: [
    'literary fiction',
    'historical fiction',
    'science fiction',
    'fantasy fiction',
    'mystery fiction',
    'fiction',
  ],
  science: [
    'natural sciences',
    'science fiction',
    'computer science',
    'biology',
    'physics',
    'chemistry',
    'astronomy',
    'mathematics',
    'scientific',
    'scientists',
  ],
  technology: [
    'information technology',
    'computer technology',
    'computer science',
    'computers',
    'engineering',
    'programming',
    'software',
    'technology',
  ],
  history: [
    'world history',
    'ancient history',
    'modern history',
    'historical events',
    'history',
  ],
  philosophy: [
    'political philosophy',
    'moral philosophy',
    'ancient philosophy',
    'ethics',
    'philosophical',
    'philosophy',
  ],
  biography: [
    'autobiography',
    'biographical fiction',
    'biography',
    'biographies',
    'memoirs',
  ],
  fantasy: [
    'epic fantasy',
    'fantasy fiction',
    'high fantasy',
    'fantasy',
  ],
  mystery: [
    'detective fiction',
    'crime fiction',
    'mystery fiction',
    'detective stories',
    'mystery',
  ],
};

function normalizeSubject(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function getSubjectScore(book, category) {
  const categoryKey = normalizeSubject(category).replace(/\s+/g, '_');
  const terms = SUBJECT_TERMS[categoryKey] ?? [categoryKey.replace(/_/g, ' ')];

  const subjects = (book.subjects ?? []).map(normalizeSubject);
  const title = normalizeSubject(book.title);

  let score = 0;

  for (const term of terms) {
    const normalizedTerm = normalizeSubject(term);

    if (!normalizedTerm) continue;

    const isGeneric = normalizedTerm === normalizeSubject(category);

    // Specific subject matches carry more weight than broad category tags.
    for (const subject of subjects) {
      if (subject === normalizedTerm) {
        score += isGeneric ? 1 : 6;
      } else if (
        !isGeneric &&
        subject.includes(normalizedTerm)
      ) {
        score += 3;
      }
    }

    // A category-related title is an additional relevance signal.
    if (!isGeneric && title.includes(normalizedTerm)) {
      score += 2;
    }
  }

  return score;
}

function rankSubjectBooks(books, category) {
  return books
    .map((book, index) => ({
      book,
      index,
      score: getSubjectScore(book, category),
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ book }) => book);
}

async function request(path, signal) {
  const url = `${BASE_URL}${path}`;

  if (cache.has(url)) return cache.get(url);

  const controller = new AbortController();
  const abort = () => controller.abort();

  signal?.addEventListener('abort', abort);

  if (signal?.aborted) abort();

  let timedOut = false;

  const timer = setTimeout(() => {
    timedOut = true;
    abort();
  }, TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (response.status === 404) {
      throw new ApiError('Open Library has no record at that address.');
    }

    if (response.status === 429) {
      throw new ApiError('Too many requests. Wait a moment, then try again.');
    }

    if (!response.ok) {
      throw new ApiError(`Open Library returned an error (${response.status}).`);
    }

    const data = await response.json();

    cache.set(url, data);

    return data;
  } catch (error) {
    if (signal?.aborted) throw error;
    if (timedOut) {
      throw new ApiError('Open Library took too long to respond.');
    }
    if (error instanceof ApiError) throw error;
    if (error instanceof SyntaxError) {
      throw new ApiError('Open Library sent an unreadable response.');
    }

    throw new ApiError('Could not reach Open Library. Check your connection.');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}

async function search(params, signal) {
  const query = new URLSearchParams({
    ...params,
    fields: FIELDS,
    limit: RESULT_LIMIT,
  });

  const data = await request(`/search.json?${query}`, signal);

  if (!Array.isArray(data?.docs)) {
    throw new ApiError('Open Library sent an unexpected response.');
  }

  return {
    total: Number(data.numFound ?? data.num_found) || 0,
    books: data.docs.map(normalizeBook).filter(Boolean),
  };
}

export const SEARCH_TYPES = [
  { value: 'q', label: 'Keywords' },
  { value: 'title', label: 'Title' },
  { value: 'author', label: 'Author' },
];

export function searchBooks({ query, type = 'q' }, signal) {
  const param = SEARCH_TYPES.some((item) => item.value === type)
    ? type
    : 'q';

  return search({ [param]: query.trim() }, signal);
}

export async function searchBySubject(subject, signal, limit = RESULT_LIMIT) {
  const slug = subject
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');

  if (!slug) {
    throw new ApiError('Invalid subject.');
  }

  const data = await request(
    `/subjects/${encodeURIComponent(slug)}.json?limit=${limit}`,
    signal,
  );

  if (!Array.isArray(data?.works)) {
    throw new ApiError('Open Library sent an unexpected subject response.');
  }

  const books = data.works
    .map((work) =>
      normalizeBook({
        ...work,
        author_name: Array.isArray(work.authors)
          ? work.authors
              .map((author) => author?.name)
              .filter(Boolean)
          : [],
        cover_i: work.cover_id,
        first_publish_year: work.first_publish_year,
        subject: work.subject,
      }),
    )
    .filter(Boolean);

  return {
    total: Number(data.work_count) || books.length,
    books: rankSubjectBooks(books, slug),
  };
}

async function fetchWork(workId, signal) {
  let work = await request(
    `/works/${encodeURIComponent(workId)}.json`,
    signal,
  );

  // Merged records point to their replacement.
  const target =
    work?.type?.key === '/type/redirect'
      ? extractWorkId(work.location)
      : null;

  if (target) {
    work = await request(`/works/${target}.json`, signal);
  }

  return work;
}

// Editions hold publishers and ISBNs, which the work record does not.
function fetchEditions(workId, signal) {
  return request(
    `/works/${encodeURIComponent(workId)}/editions.json?limit=50`,
    signal,
  );
}

async function fetchAuthorName(key, signal) {
  if (!/^\/authors\/OL\d+A$/.test(key)) return null;

  const author = await request(`${key}.json`, signal);

  return typeof author?.name === 'string' ? author.name : null;
}

export async function getBookDetails(workId, signal) {
  if (!/^OL\d+W$/.test(workId)) {
    throw new ApiError('That is not a valid Open Library work ID.');
  }

  const work = await fetchWork(workId, signal);
  const id = extractWorkId(work?.key) ?? workId;

  const authorKeys = (
    Array.isArray(work?.authors) ? work.authors : []
  )
    .map((entry) => entry?.author?.key)
    .filter((key) => typeof key === 'string')
    .slice(0, 5);

  // Extra metadata is optional: a failure here must not hide the book.
  const [editionsResult, ...authorResults] = await Promise.allSettled([
    fetchEditions(id, signal),
    ...authorKeys.map((key) => fetchAuthorName(key, signal)),
  ]);

  signal?.throwIfAborted();

  const editions =
    editionsResult.status === 'fulfilled' &&
    Array.isArray(editionsResult.value?.entries)
      ? editionsResult.value.entries.filter(Boolean)
      : [];

  const covers = Array.isArray(work?.covers) ? work.covers : [];

  return {
    id,
    title: typeof work?.title === 'string' ? work.title : 'Untitled',
    authors: authorResults
      .map((result) => result.value)
      .filter(Boolean),
    coverId:
      covers.find((cover) => Number.isInteger(cover) && cover > 0) ?? null,
    description: getDescription(work?.description),
    firstPublished:
      typeof work?.first_publish_date === 'string'
        ? work.first_publish_date
        : '',
    subjects: unique(toList(work?.subjects)).slice(0, 18),
    publishers: unique(
      editions.flatMap((edition) => toList(edition.publishers)),
    ).slice(0, 8),
    isbns: unique(
      editions.flatMap((edition) => [
        ...toList(edition.isbn_13),
        ...toList(edition.isbn_10),
      ]),
    ).slice(0, 6),
    editionCount:
      Number(editionsResult.value?.size) || editions.length,
    partial: editionsResult.status === 'rejected',
    url: `${BASE_URL}/works/${id}`,
  };
}
