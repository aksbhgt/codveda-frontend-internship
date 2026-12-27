
import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

const DEFAULT_FILTERS = {
  sort: 'relevance',
  yearFrom: '',
  yearTo: '',
};

// Sort and year filters are shared across pages.
export function AppProvider({ children }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const value = {
    filters,

    updateFilters: (changes) =>
      setFilters((current) => ({
        ...current,
        ...changes,
      })),

    // Clear year filters without resetting the selected sort order.
    clearFilters: () =>
      setFilters((current) => ({
        ...current,
        yearFrom: '',
        yearTo: '',
      })),

    hasFilters: Boolean(filters.yearFrom || filters.yearTo),
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useApp must be used inside AppProvider');
  }

  return context;
}
