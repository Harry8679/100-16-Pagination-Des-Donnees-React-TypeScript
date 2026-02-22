import type { ItemsPerPageSelectorProps } from '../types';

export const ItemsPerPageSelector = ({
  itemsPerPage,
  onItemsPerPageChange,
  options = [10, 25, 50, 100],
}: ItemsPerPageSelectorProps) => {
  return (
    <div className="flex items-center gap-3">
      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
        Afficher
      </label>
      <select
        value={itemsPerPage}
        onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
        className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-blue-500 outline-none transition-colors"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <span className="text-sm text-gray-600 dark:text-gray-400">
        par page
      </span>
    </div>
  );
};