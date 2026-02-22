import { useState, useCallback } from 'react';

export const useSearch = (initialValue: string = '') => {
  const [searchQuery, setSearchQuery] = useState(initialValue);

  const handleSearch = useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  const resetSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  return {
    searchQuery,
    handleSearch,
    resetSearch,
  };
};