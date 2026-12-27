import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Cover } from '../components/BookCard.jsx';
import ErrorState from '../components/ErrorState.jsx';
import useFetch from '../hooks/useFetch.js';
import { getBookDetails } from '../services/bookApi.js';

export default function BookDetails() {
  const { workId } = useParams();
  const navigate = useNavigate();
  const { status, data: book, error, retry } = useFetch(workId, (signal) => getBookDetails(workId, signal));

  useEffect(() => {
    if (book) document.title = `${book.title} · OpenShelf`;
  }, [book]);

  // Go back to the previous results, or home if this page was opened directly.
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/'));

  return (
    <div className="container section">
      <button type="button" className="back" onClick={goBack}>
        <ArrowLeft size={18} aria-hidden="true" /> Back
      </button>

      {status === 'loading' && (
        <div className="details" role="status">
          <span className="sr-only">Loading book details…</span>
          <div className="skeleton cover" />
          <div>
            <div className="skeleton heading" />
            <div className="skeleton line" />
            <div className="skeleton line" />
            <div className="skeleton line short" />
          </div>
        </div>
      )}

      {status === 'error' && <ErrorState message={error} onRetry={retry} />}

      {status === 'success' && (
        <article className="details">
          <Cover coverId={book.coverId} title={book.title} size="L" priority />
          <div>
            <h1>{book.title}</h1>
            <p className="details-authors">{book.authors.join(', ') || 'Unknown author'}</p>

            <h2>About this book</h2>
            {book.description ? (
              book.description.split(/\n+/).map((paragraph, index) => <p key={index}>{paragraph}</p>)
            ) : (
              <p>No description has been added for this book yet.</p>
            )}

            <h2>Publication</h2>
            <dl>
              <dt>First published</dt>
              <dd>{book.firstPublished || 'Not recorded'}</dd>
              <dt>Editions</dt>
              <dd>{book.editionCount || 'Not recorded'}</dd>
              <dt>Publishers</dt>
              <dd>{book.publishers.join(', ') || 'Not recorded'}</dd>
              <dt>ISBN</dt>
              <dd>{book.isbns.join(', ') || 'Not recorded'}</dd>
            </dl>
            {book.partial && (
              <p role="status">
                Edition details could not be loaded.{' '}
                <button type="button" className="back" onClick={retry}>Retry</button>
              </p>
            )}

            {book.subjects.length > 0 && (
              <>
                <h2>Subjects</h2>
                <ul className="tags">
                  {book.subjects.map((subject) => <li key={subject}>{subject}</li>)}
                </ul>
              </>
            )}

            <a className="button" href={book.url} target="_blank" rel="noreferrer">
              View on Open Library <ExternalLink size={16} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </article>
      )}
    </div>
  );
}
