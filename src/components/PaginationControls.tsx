import type { PaginationControlsProps } from '../types';

export const PaginationControls = ({
  currentPage,
  totalPages,
  onPageChange,
  onFirstPage,
  onLastPage,
  onPreviousPage,
  onNextPage,
}: PaginationControlsProps) => {
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  return (
    <div className="flex items-center gap-2">
      {/* First page */}
      <button
        onClick={onFirstPage}
        disabled={isFirstPage}
        className="px-3 py-2 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        title="Première page"
      >
        ⏮
      </button>

      {/* Previous page */}
      <button
        onClick={onPreviousPage}
        disabled={isFirstPage}
        className="px-4 py-2 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        title="Page précédente"
      >
        ◀
      </button>

      {/* Current page indicator */}
      <div className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
        <span className="font-semibold text-gray-800 dark:text-white">
          {currentPage}
        </span>
        <span className="text-gray-500 dark:text-gray-400 mx-1">/</span>
        <span className="text-gray-600 dark:text-gray-400">{totalPages}</span>
      </div>

      {/* Next page */}
      <button
        onClick={onNextPage}
        disabled={isLastPage}
        className="px-4 py-2 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        title="Page suivante"
      >
        ▶
      </button>

      {/* Last page */}
      <button
        onClick={onLastPage}
        disabled={isLastPage}
        className="px-3 py-2 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        title="Dernière page"
      >
        ⏭
      </button>
    </div>
  );
};