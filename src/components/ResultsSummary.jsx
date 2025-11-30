import React from 'react';
import { formatCurrency, formatPercentage } from '../utils/calculations';

export default function ResultsSummary({ results, milestones }) {
  return (
    <div className="space-y-6">
      {/* Main Result - Final Balance */}
      <div className="card bg-gradient-to-br from-primary to-blue-600 text-white">
        <h2 className="text-lg font-medium opacity-90 mb-2">Final Balance</h2>
        <p className="text-5xl font-bold mb-4">
          {formatCurrency(results.finalBalance)}
        </p>
        <p className="text-sm opacity-90">
          After {results.yearlyData.length} years of investing
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Contributions */}
        <div className="card bg-gradient-to-br from-secondary to-green-600 text-white">
          <h3 className="text-sm font-medium opacity-90 mb-2">Total Contributions</h3>
          <p className="text-3xl font-bold">
            {formatCurrency(results.totalContributions)}
          </p>
          <p className="text-xs opacity-90 mt-2">Your money invested</p>
        </div>

        {/* Total Interest Earned */}
        <div className="card bg-gradient-to-br from-accent to-yellow-600 text-white">
          <h3 className="text-sm font-medium opacity-90 mb-2">Interest Earned</h3>
          <p className="text-3xl font-bold">
            {formatCurrency(results.totalInterest)}
          </p>
          <p className="text-xs opacity-90 mt-2">Growth from compound interest</p>
        </div>

        {/* Effective Yield */}
        <div className="card bg-gradient-to-br from-purple-600 to-pink-600 text-white">
          <h3 className="text-sm font-medium opacity-90 mb-2">Effective Yield</h3>
          <p className="text-3xl font-bold">
            {formatPercentage(results.effectiveYield)}
          </p>
          <p className="text-xs opacity-90 mt-2">Total return on investment</p>
        </div>
      </div>

      {/* Milestones */}
      {milestones.length > 0 && (
        <div className="card">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Wealth Milestones
          </h3>
          <div className="space-y-3">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white font-bold">
                    ✓
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(milestone.amount)}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Reached in year {milestone.year}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {formatCurrency(milestone.exactBalance)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No Milestones Message */}
      {milestones.length === 0 && (
        <div className="card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
          <p className="text-blue-800 dark:text-blue-200">
            Adjust your inputs to see when you'll reach key wealth milestones ($100K, $250K, $500K, $1M)
          </p>
        </div>
      )}
    </div>
  );
}
