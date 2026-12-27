import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { formatAuthors, formatYear, getCoverUrl } from '../utils/bookHelpers.js';

export function Cover({ coverId, title, size = 'M' }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const url = getCoverUrl(coverId, size);

  if (!url || failedUrl === url) {
    return (
      <div className="cover cover-fallback" role="img" aria-label={`No cover available for ${title}`}>
        <BookOpen aria-hidden="true" />
        <span aria-hidden="true">{title}</span>
      </div>
    );
  }
  return (
    <img className="cover" src={url} alt={`Cover of ${title}`} loading="lazy" onError={() => setFailedUrl(url)} />
  );
}

export default function BookCard({ book }) {
  return (
    <Link to={`/book/${book.id}`} className="book-card">
      <Cover coverId={book.coverId} title={book.title} />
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
