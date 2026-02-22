import { getPageNumbers } from '../utils/helpers';
import type { PageNumbersProps } from '../types';

export const PageNumbers = ({
  currentPage,
  totalPages,
  onPageChange,
  maxVisible = 7,
}: PageNumbersProps) => {
  const pages = getPageNumbers(currentPage, totalPages, maxVisible);

  return (
    <div className="flex items-center gap-1">
      {pages.map((page, index) => {
        if (page === '...') {
          return (
            <span
              key={`ellipsis-${index}`}
              className="px-3 py-2 text-gray-500 dark:text-gray-400"
            >
              ...
            </span>
          );
        }

        const pageNumber = page as number;
        const isActive = pageNumber === currentPage;

        return (
          <button
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            className={`min-w-[40px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 ${
              isActive
                ? 'bg-blue-500 text-white shadow-lg scale-110'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {pageNumber}
          </button>
        );
      })}
    </div>
  );
};