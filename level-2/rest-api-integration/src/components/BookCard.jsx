import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { formatAuthors, formatYear, getCoverUrl } from '../utils/bookHelpers.js';

const SIZES = {
  S: { width: 180, height: 270 },
  M: { width: 180, height: 270 },
  L: { width: 320, height: 480 },
};

export function Cover({ coverId, title, size = 'M', priority = false }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const url = getCoverUrl(coverId, size);
  const dimensions = SIZES[size] ?? SIZES.M;

  if (!url || failedUrl === url) {
    return (
      <div className="cover cover-fallback" role="img" aria-label={`No cover available for ${title}`}>
        <BookOpen aria-hidden="true" />
        <span aria-hidden="true">{title}</span>
      </div>
    );
  }
  return (
    <img
      className="cover"
      src={url}
      alt={`Cover of ${title}`}
      width={dimensions.width}
      height={dimensions.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailedUrl(url)}
    />
  );
}

export default function BookCard({ book, priority = false }) {
  return (
    <Link to={`/book/${book.id}`} className="book-card">
      <Cover coverId={book.coverId} title={book.title} priority={priority} />
      <p className="label">{book.subject || 'Book'}</p>
      <h3 title={book.title}>{book.title}</h3>
      <p className="author">{formatAuthors(book.authors)}</p>
      <p className="book-meta">
        {formatYear(book.year)}
        {book.publisher && ` · ${book.publisher}`}
      </p>
    </Link>
  );
}
