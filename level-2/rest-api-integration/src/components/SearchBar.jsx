import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import useDebounce from '../hooks/useDebounce.js';
import { SEARCH_TYPES } from '../services/bookApi.js';

export const MIN_QUERY_LENGTH = 3; // avoids very broad requests while typing

export default function SearchBar({ query, type, onSearch }) {
  const [text, setText] = useState(query);
  const [hint, setHint] = useState('');
  const debounced = useDebounce(text, 450);
  const lastSent = useRef(query);

  // Follow outside changes to the URL (Back button, logo link).
  useEffect(() => {
    if (query !== lastSent.current) {
      lastSent.current = query;
      setText(query);
    }
  }, [query]);

  const send = (value, nextType, options) => {
    lastSent.current = value;
    onSearch(value, nextType, options);
  };

  useEffect(() => {
    if (debounced !== text) return; // still typing
    const value = debounced.trim();
    const longEnough = value.length >= MIN_QUERY_LENGTH || value === '';
    if (longEnough && value !== lastSent.current) send(value, type, { replace: true });
    // Only the debounced value should trigger a search.
  }, [debounced]);

  const submit = (event) => {
    event.preventDefault();
    const value = text.trim();
    if (value.length < MIN_QUERY_LENGTH) {
      setHint(`Type at least ${MIN_QUERY_LENGTH} characters.`);
      return;
    }
    send(value, type, { replace: false });
  };

  return (
    <form className="search" role="search" onSubmit={submit}>
      <label htmlFor="search-type" className="sr-only">Search by</label>
      <select
        id="search-type"
        value={type}
        onChange={(event) => {
          const value = text.trim();
          send(value.length >= MIN_QUERY_LENGTH ? value : '', event.target.value, { replace: true });
        }}
      >
        {SEARCH_TYPES.map((item) => (
          <option key={item.value} value={item.value}>{item.label}</option>
        ))}
      </select>
      <label htmlFor="search-input" className="sr-only">Search books</label>
      <input
        id="search-input"
        type="search"
        value={text}
        placeholder="Try “Dune” or “Le Guin”"
        onChange={(event) => {
          setText(event.target.value);
          setHint('');
        }}
      />
      <button type="submit" className="button">
        <Search size={18} aria-hidden="true" /> Search
      </button>
      <p className="search-hint" role="status">{hint}</p>
    </form>
  );
}
