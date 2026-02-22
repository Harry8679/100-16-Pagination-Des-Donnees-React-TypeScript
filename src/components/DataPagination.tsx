import { useState, useMemo } from 'react';
import { users } from '../data/users';
import { usePagination } from '../hooks/usePagination';
import { useSearch } from '../hooks/useSearch';
import { useSort } from '../hooks/useSort';
import { sortData, searchData, filterData, paginateData } from '../utils/helpers';
import { Table } from './Table';
import { PaginationControls } from './PaginationControls';
import { PageNumbers } from './PageNumbers';
import { ItemsPerPageSelector } from './ItemsPerPageSelector';
import { SearchBar } from './SearchBar';
import { FilterBar } from './FilterBar';
import { Statistics } from './Statistics';
import type { FilterConfig } from '../types';

export const DataPagination = () => {
  const { searchQuery, handleSearch } = useSearch();
  const { sortConfig, handleSort } = useSort();
  const [filters, setFilters] = useState<FilterConfig>({
    role: '',
    department: '',
    status: '',
  });

  // Process data: filter → search → sort
  const processedData = useMemo(() => {
    let data = users;
    
    // Apply filters
    data = filterData(data, filters);
    
    // Apply search
    data = searchData(data, searchQuery);
    
    // Apply sort
    data = sortData(data, sortConfig.field, sortConfig.direction);
    
    return data;
  }, [searchQuery, filters, sortConfig]);

  const {
    currentPage,
    itemsPerPage,
    totalPages,
    goToPage,
    goToFirstPage,
    goToLastPage,
    goToNextPage,
    goToPreviousPage,
    changeItemsPerPage,
  } = usePagination(processedData.length);

  // Get current page data
  const currentPageData = useMemo(
    () => paginateData(processedData, currentPage, itemsPerPage),
    [processedData, currentPage, itemsPerPage]
  );

  const handleResetFilters = () => {
    setFilters({ role: '', department: '', status: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            📄 Pagination de Données
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">
            Projet 16/100 • Array.slice() & Navigation
          </p>
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            Gestion avancée de la pagination et du tri
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <SearchBar
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Rechercher par nom, email, rôle ou département..."
          />
        </div>

        {/* Filters */}
        <div className="mb-6">
          <FilterBar
            filters={filters}
            onFilterChange={setFilters}
            onReset={handleResetFilters}
          />
        </div>

        {/* Statistics & Items per page */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <Statistics
            pagination={{
              currentPage,
              itemsPerPage,
              totalItems: users.length,
              totalPages,
            }}
            filteredCount={processedData.length}
          />
          <ItemsPerPageSelector
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={changeItemsPerPage}
          />
        </div>

        {/* Table */}
        <div className="mb-6">
          <Table
            data={currentPageData}
            sortConfig={sortConfig}
            onSort={handleSort}
          />
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-wrap justify-between items-center gap-4">
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={goToPage}
              onFirstPage={goToFirstPage}
              onLastPage={goToLastPage}
              onPreviousPage={goToPreviousPage}
              onNextPage={goToNextPage}
            />
            <PageNumbers
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={goToPage}
            />
          </div>
        )}
      </div>
    </div>
  );
};