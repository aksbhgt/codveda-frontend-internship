import { useApp } from '../context/AppContext.jsx';
import useFetch from '../hooks/useFetch.js';
import { filterAndSort } from '../utils/bookHelpers.js';
import BookGrid from './BookGrid.jsx';
import EmptyState from './EmptyState.jsx';
import ErrorState from './ErrorState.jsx';
import FilterPanel from './FilterPanel.jsx';
import LoadingState from './LoadingState.jsx';

// Shared by search results and category browsing.
export default function BookResults({ requestKey, fetcher, emptyMessage }) {
  const { status, data, error, retry } = useFetch(requestKey, fetcher);
  const { filters, clearFilters } = useApp();

  if (status === 'loading') return <LoadingState />;
  if (status === 'error') return <ErrorState message={error} onRetry={retry} />;
  if (!data.books.length) return <EmptyState title="Nothing on this shelf" message={emptyMessage} />;

  const visible = filterAndSort(data.books, filters);

  return (
    <>
      <FilterPanel />
      <p className="result-count" role="status">
        Showing {visible.length} of {data.books.length} loaded books ({data.total.toLocaleString()} matches). Sorting
        and filters apply to the loaded books.
      </p>
      {visible.length ? (
        <BookGrid books={visible} />
      ) : (
        <EmptyState title="No books in those years" message="Widen the year range or clear the filters.">
          <button type="button" className="button" onClick={clearFilters}>Clear filters</button>
        </EmptyState>
      )}
    </>
  );
}
