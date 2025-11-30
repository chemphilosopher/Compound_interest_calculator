import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../../utils/calculations';

export default function BreakdownChart({ yearlyData }) {
  const data = yearlyData.map(d => ({
    year: d.year,
    contributions: d.totalContributions,
    interest: d.totalInterest,
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
            Year {payload[0].payload.year}
          </p>
          <p className="text-sm text-primary">
            Contributions: {formatCurrency(payload[0].value)}
          </p>
          <p className="text-sm text-secondary">
            Interest: {formatCurrency(payload[1].value)}
          </p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
            Total: {formatCurrency(payload[0].value + payload[1].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        Principal vs Interest Over Time
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="year"
            stroke="#6b7280"
            label={{ value: 'Years', position: 'insideBottom', offset: -5 }}
          />
          <YAxis
            stroke="#6b7280"
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            label={{ value: 'Amount', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Area
            type="monotone"
            dataKey="contributions"
            stackId="1"
            stroke="#1e40af"
            fill="#1e40af"
            name="Your Contributions"
          />
          <Area
            type="monotone"
            dataKey="interest"
            stackId="1"
            stroke="#059669"
            fill="#059669"
            name="Compound Interest"
          />
        </AreaChart>
      </ResponsiveContainer>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
        Notice the "hockey stick" effect - compound interest accelerates over time, eventually exceeding your contributions.
      </p>
    </div>
  );
}
