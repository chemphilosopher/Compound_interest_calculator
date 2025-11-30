import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../../utils/calculations';

export default function ContributionComparisonChart({ contributionComparison }) {
  const data = contributionComparison.map(d => ({
    contribution: `$${d.contribution}`,
    balance: d.finalBalance,
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
            Monthly: {payload[0].payload.contribution}
          </p>
          <p className="text-sm text-secondary font-semibold">
            Final: {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        Monthly Contribution Impact
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="contribution"
            stroke="#6b7280"
            label={{ value: 'Monthly Contribution', position: 'insideBottom', offset: -5 }}
          />
          <YAxis
            stroke="#6b7280"
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            label={{ value: 'Final Balance', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar
            dataKey="balance"
            fill="#d97706"
            name="Final Balance"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
        See how different monthly contribution levels impact your final wealth. Even small increases add up significantly.
      </p>
    </div>
  );
}
