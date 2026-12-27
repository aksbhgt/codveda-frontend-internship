import { Link, useSearchParams } from 'react-router-dom';
import BookGrid from '../components/BookGrid.jsx';
import CategoryList from '../components/CategoryList.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import LoadingState from '../components/LoadingState.jsx';
import SearchBar, { MIN_QUERY_LENGTH } from '../components/SearchBar.jsx';
import useFetch from '../hooks/useFetch.js';
import { searchBySubject } from '../services/bookApi.js';
import SearchResults from './SearchResults.jsx';

const FEATURED_SUBJECT = 'classic literature';

function Featured() {
  const { status, data, error, retry } = useFetch('featured', (signal) => searchBySubject(FEATURED_SUBJECT, signal, 12));
  // Prefer books with covers for the showcase.
  const books = data ? data.books.filter((book) => book.coverId).slice(0, 5) : [];

  return (
    <section className="container section" aria-labelledby="featured-title">
      <p className="label">Featured discovery</p>
      <h2 id="featured-title">From the classics shelf</h2>
      {status === 'loading' && <LoadingState count={5} />}
      {status === 'error' && <ErrorState message={error} onRetry={retry} />}
      {status === 'success' &&
        (books.length ? (
          <BookGrid books={books} />
        ) : (
          <EmptyState title="No featured books today" message="Search above or browse a category." />
        ))}
    </section>
  );
}

export default function Home() {
  const [params, setParams] = useSearchParams();
  const query = (params.get('q') ?? '').trim();
  const type = params.get('type') ?? 'q';

  const handleSearch = (value, nextType, options) => {
    const next = {};
    if (value) next.q = value;
    if (nextType !== 'q') next.type = nextType;
    setParams(next, options);
  };

  return (
    <>
      <section className={`hero ${query ? 'hero-compact' : ''}`}>
        <div className="container">
          <p className="label">Open books, open minds</p>
          <h1>Find your next chapter.</h1>
          <p className="lede">Search millions of records from Open Library by title, author or idea.</p>
          <SearchBar query={query} type={type} onSearch={handleSearch} />
        </div>
      </section>

      {query.length >= MIN_QUERY_LENGTH ? (
        <SearchResults query={query} type={type} />
      ) : (
        <Featured />
      )}

      <section className="container section" aria-labelledby="subjects-title">
        <p className="label">Popular subjects</p>
        <h2 id="subjects-title">Wander the aisles</h2>
        <CategoryList />
        <Link to="/categories" className="text-link">Browse all categories →</Link>
      </section>
    </>
  );
}
