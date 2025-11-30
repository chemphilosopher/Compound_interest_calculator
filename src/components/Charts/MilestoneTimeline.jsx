import React from 'react';
import { formatCurrency } from '../../utils/calculations';

export default function MilestoneTimeline({ milestones, totalYears }) {
  const allMilestones = [
    { amount: 100000, label: '$100K' },
    { amount: 250000, label: '$250K' },
    { amount: 500000, label: '$500K' },
    { amount: 1000000, label: '$1M' },
  ];

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
        Wealth Milestone Timeline
      </h3>

      {milestones.length > 0 ? (
        <div className="space-y-6">
          {/* Timeline visualization */}
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
            <div className="space-y-6">
              {allMilestones.map((target, index) => {
                const reached = milestones.find(m => m.amount === target.amount);
                const isReached = !!reached;

                return (
                  <div key={target.amount} className="relative flex items-center">
                    {/* Timeline dot */}
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-sm z-10 ${
                        isReached
                          ? 'bg-gradient-to-br from-secondary to-green-600'
                          : 'bg-gray-400 dark:bg-gray-600'
                      }`}
                    >
                      {isReached ? '✓' : '—'}
                    </div>

                    {/* Milestone info */}
                    <div className="ml-6 flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className={`text-lg font-bold ${
                            isReached
                              ? 'text-secondary dark:text-green-400'
                              : 'text-gray-500 dark:text-gray-500'
                          }`}>
                            {target.label}
                          </h4>
                          {isReached ? (
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Reached in year {reached.year} of {totalYears}
                            </p>
                          ) : (
                            <p className="text-sm text-gray-500 dark:text-gray-500">
                              Not reached in {totalYears} years
                            </p>
                          )}
                        </div>

                        {isReached && (
                          <div className="text-right">
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">
                              {formatCurrency(reached.exactBalance)}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              Balance at milestone
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Progress bar */}
                      {isReached && (
                        <div className="mt-2 bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-secondary to-green-600 h-full rounded-full transition-all duration-500"
                            style={{ width: `${(reached.year / totalYears) * 100}%` }}
                          ></div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Summary stats */}
          <div className="mt-6 p-4 bg-secondary/10 rounded-lg border border-secondary/30">
            <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Milestone Summary
            </p>
            <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
              <li>• Reached <span className="font-semibold text-secondary">{milestones.length} of 4</span> major milestones</li>
              {milestones.length > 0 && (
                <li>• First milestone in year <span className="font-semibold">{milestones[0].year}</span></li>
              )}
              {milestones.length === 4 && (
                <li>• Became a millionaire in year <span className="font-semibold">{milestones[3].year}</span></li>
              )}
            </ul>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 dark:text-gray-600 text-6xl mb-4">📊</div>
          <p className="text-gray-600 dark:text-gray-400">
            Increase your contributions or investment timeline to reach wealth milestones
          </p>
        </div>
      )}
    </div>
  );
}
