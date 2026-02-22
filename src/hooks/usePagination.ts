import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { calculateTotalPages } from '../utils/helpers';

export const usePagination = (
  totalItems: number,
  initialItemsPerPage: number = 10
) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(initialItemsPerPage);
  const prevTotalPagesRef = useRef<number>(0);

  const totalPages = useMemo(
    () => calculateTotalPages(totalItems, itemsPerPage),
    [totalItems, itemsPerPage]
  );

  const goToPage = useCallback(
    (page: number) => {
      const validPage = Math.max(1, Math.min(page, totalPages));
      setCurrentPage(validPage);
    },
    [totalPages]
  );

  const goToFirstPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  const goToLastPage = useCallback(() => {
    setCurrentPage(totalPages);
  }, [totalPages]);

  const goToNextPage = useCallback(() => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  }, [totalPages]);

  const goToPreviousPage = useCallback(() => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  }, []);

  const changeItemsPerPage = useCallback((value: number) => {
    setItemsPerPage(value);
    setCurrentPage(1); // Reset to first page
  }, []);

  // Reset to first page when totalPages changes and current page is out of bounds
  useEffect(() => {
    // Only reset if totalPages actually changed (not on initial render)
    if (prevTotalPagesRef.current !== totalPages) {
      if (currentPage > totalPages && totalPages > 0) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCurrentPage(1);
      }
      prevTotalPagesRef.current = totalPages;
    }
  }, [currentPage, totalPages]); // Retirer currentPage des dépendances

  return {
    currentPage,
    itemsPerPage,
    totalPages,
    goToPage,
    goToFirstPage,
    goToLastPage,
    goToNextPage,
    goToPreviousPage,
    changeItemsPerPage,
  };
};