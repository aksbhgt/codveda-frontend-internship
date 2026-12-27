import BookResults from '../components/BookResults.jsx';
import { searchBooks } from '../services/bookApi.js';

export default function SearchResults({ query, type }) {
  return (
    <section className="container section" aria-labelledby="results-title">
      <h2 id="results-title">Results for “{query}”</h2>
      <BookResults
        requestKey={`search:${type}:${query}`}
        fetcher={(signal) => searchBooks({ query, type }, signal)}
        emptyMessage="Check the spelling, try fewer words or search by keywords instead."
      />
    </section>
  );
}
