import { useApp } from '../context/AppContext.jsx';

export default function FilterPanel() {
  const { filters, updateFilters, clearFilters, hasFilters } = useApp();

  return (
    <fieldset className="filters">
      <legend className="sr-only">Sort and filter results</legend>
      <label>
        Sort
        <select value={filters.sort} onChange={(e) => updateFilters({ sort: e.target.value })}>
          <option value="relevance">Relevance</option>
          <option value="title">Title (A–Z)</option>
          <option value="newest">Newest first</option>
        </select>
      </label>
      {[['yearFrom', 'From year'], ['yearTo', 'To year']].map(([key, label]) => (
        <label key={key}>
          {label}
          <input
            inputMode="numeric"
            maxLength={4}
            placeholder="Any"
            value={filters[key]}
            onChange={(e) => updateFilters({ [key]: e.target.value.replace(/\D/g, '') })}
          />
        </label>
      ))}
      <button type="button" className="button button-outline" onClick={clearFilters} disabled={!hasFilters}>
        Clear filters
      </button>
    </fieldset>
  );
}
