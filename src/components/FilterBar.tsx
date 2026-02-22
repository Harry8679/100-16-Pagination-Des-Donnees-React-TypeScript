import type { FilterBarProps } from '../types';

export const FilterBar = ({ filters, onFilterChange, onReset }: FilterBarProps) => {
  const roles = ['', 'Admin', 'User', 'Manager', 'Developer', 'Designer'];
  const departments = ['', 'IT', 'Sales', 'Marketing', 'HR', 'Finance', 'Operations'];
  const statuses = ['', 'active', 'inactive', 'pending'];

  const hasActiveFilters = filters.role || filters.department || filters.status;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex flex-wrap gap-4 items-end">
        {/* Role filter */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Rôle
          </label>
          <select
            value={filters.role}
            onChange={(e) => onFilterChange({ ...filters, role: e.target.value })}
            className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-blue-500 outline-none transition-colors"
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {role || 'Tous les rôles'}
              </option>
            ))}
          </select>
        </div>

        {/* Department filter */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Département
          </label>
          <select
            value={filters.department}
            onChange={(e) => onFilterChange({ ...filters, department: e.target.value })}
            className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-blue-500 outline-none transition-colors"
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept || 'Tous les départements'}
              </option>
            ))}
          </select>
        </div>

        {/* Status filter */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Statut
          </label>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
            className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-blue-500 outline-none transition-colors"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === '' ? 'Tous les statuts' : status === 'active' ? 'Actif' : status === 'inactive' ? 'Inactif' : 'En attente'}
              </option>
            ))}
          </select>
        </div>

        {/* Reset button */}
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="px-6 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-lg font-semibold transition-colors"
          >
            Réinitialiser
          </button>
        )}
      </div>
    </div>
  );
};