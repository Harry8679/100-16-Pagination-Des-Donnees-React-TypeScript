import type { StatisticsProps } from '../types';

export const Statistics = ({ pagination, filteredCount }: StatisticsProps) => {
  const { currentPage, itemsPerPage, totalItems } = pagination;

  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, filteredCount);

  return (
    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
      <div className="flex items-center gap-2">
        <span className="font-semibold text-gray-800 dark:text-white">
          {startItem}-{endItem}
        </span>
        <span>sur</span>
        <span className="font-semibold text-gray-800 dark:text-white">
          {filteredCount}
        </span>
        <span>résultats</span>
      </div>

      {filteredCount !== totalItems && (
        <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-900 rounded-lg">
          <span className="font-semibold text-blue-700 dark:text-blue-300">
            Filtré de {totalItems} au total
          </span>
        </div>
      )}
    </div>
  );
};