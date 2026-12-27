import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);
const DEFAULT_FILTERS = { sort: 'relevance', yearFrom: '', yearTo: '' };

// Sort and year filters are shared, so they stay put while you browse.
export function AppProvider({ children }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const value = {
    filters,
    updateFilters: (changes) => setFilters((current) => ({ ...current, ...changes })),
    clearFilters: () => setFilters(DEFAULT_FILTERS),
    hasFilters: Object.keys(DEFAULT_FILTERS).some((key) => filters[key] !== DEFAULT_FILTERS[key]),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}
