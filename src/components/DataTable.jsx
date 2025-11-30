import React, { useState } from 'react';
import { formatCurrency, exportToCSV } from '../utils/calculations';

export default function DataTable({ yearlyData }) {
  const [sortConfig, setSortConfig] = useState({ key: 'year', direction: 'asc' });

  const sortedData = [...yearlyData].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig(current => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleExport = () => {
    const csv = exportToCSV(yearlyData);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `compound-interest-breakdown-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) {
      return <span className="text-gray-400">⇅</span>;
    }
    return <span>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>;
  };

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          Year-by-Year Breakdown
        </h3>
        <button
          onClick={handleExport}
          className="btn-primary text-sm"
        >
          Export to CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th
                onClick={() => handleSort('year')}
                className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Year <SortIcon columnKey="year" />
              </th>
              <th
                onClick={() => handleSort('startingBalance')}
                className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Starting Balance <SortIcon columnKey="startingBalance" />
              </th>
              <th
                onClick={() => handleSort('contributions')}
                className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Contributions <SortIcon columnKey="contributions" />
              </th>
              <th
                onClick={() => handleSort('interestEarned')}
                className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Interest Earned <SortIcon columnKey="interestEarned" />
              </th>
              <th
                onClick={() => handleSort('endingBalance')}
                className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Ending Balance <SortIcon columnKey="endingBalance" />
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
            {sortedData.map((row, index) => (
              <tr
                key={row.year}
                className={index % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-800'}
              >
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                  {row.year}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 font-mono">
                  {formatCurrency(row.startingBalance)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-primary dark:text-blue-400 font-mono">
                  {formatCurrency(row.contributions)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary dark:text-green-400 font-mono">
                  {formatCurrency(row.interestEarned)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white font-mono">
                  {formatCurrency(row.endingBalance)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
        Click column headers to sort. Export to CSV for further analysis in spreadsheet software.
      </p>
    </div>
  );
}
