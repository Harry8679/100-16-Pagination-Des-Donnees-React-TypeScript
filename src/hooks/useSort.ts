import { useState, useCallback } from 'react';
import type { SortField, SortDirection, SortConfig } from '../types';

export const useSort = (initialField: SortField | null = null) => {
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: initialField,
    direction: 'asc',
  });

  const handleSort = useCallback((field: SortField) => {
    setSortConfig((prev) => {
      if (prev.field === field) {
        // Toggle direction if same field
        return {
          field,
          direction: prev.direction === 'asc' ? 'desc' : 'asc',
        };
      }
      // New field, default to ascending
      return {
        field,
        direction: 'asc',
      };
    });
  }, []);

  const resetSort = useCallback(() => {
    setSortConfig({
      field: null,
      direction: 'asc',
    });
  }, []);

  return {
    sortConfig,
    handleSort,
    resetSort,
  };
};