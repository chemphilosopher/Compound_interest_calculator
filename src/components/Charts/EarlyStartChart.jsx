import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../../utils/calculations';

export default function EarlyStartChart({ earlyStartComparison }) {
  const data = [
    {
      scenario: 'Start at 25',
      finalBalance: earlyStartComparison.earlyStart.finalBalance,
      totalContributions: earlyStartComparison.earlyStart.totalContributions,
      interest: earlyStartComparison.earlyStart.totalInterest,
      years: earlyStartComparison.earlyStart.years,
    },
    {
      scenario: 'Start at 35',
      finalBalance: earlyStartComparison.lateStart.finalBalance,
      totalContributions: earlyStartComparison.lateStart.totalContributions,
      interest: earlyStartComparison.lateStart.totalInterest,
      years: earlyStartComparison.lateStart.years,
    },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
            {item.scenario} ({item.years} years)
          </p>
          <p className="text-sm text-primary">
            Contributions: {formatCurrency(item.totalContributions)}
          </p>
          <p className="text-sm text-secondary">
            Interest: {formatCurrency(item.interest)}
          </p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
            Total: {formatCurrency(item.finalBalance)}
          </p>
        </div>
      );
    }
    return null;
  };

  const difference = earlyStartComparison.earlyStart.finalBalance - earlyStartComparison.lateStart.finalBalance;
  const percentDifference = (difference / earlyStartComparison.lateStart.finalBalance) * 100;

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        The Power of Starting Early
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="scenario" stroke="#6b7280" />
          <YAxis
            stroke="#6b7280"
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar dataKey="finalBalance" fill="#059669" name="Final Balance" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 p-4 bg-accent/10 rounded-lg border border-accent/30">
        <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
          Starting 10 Years Earlier Results In:
        </p>
        <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
          <li>• <span className="font-semibold text-secondary">{formatCurrency(difference)}</span> more wealth</li>
          <li>• <span className="font-semibold text-secondary">{percentDifference.toFixed(0)}%</span> higher balance</li>
          <li>• Only <span className="font-semibold">{formatCurrency(earlyStartComparison.earlyStart.totalContributions - earlyStartComparison.lateStart.totalContributions)}</span> more contributed</li>
        </ul>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
        Time in the market beats timing the market. Starting early gives compound interest more time to work its magic.
      </p>
    </div>
  );
}
