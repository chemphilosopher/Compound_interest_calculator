import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../../utils/calculations';

const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6'];

export default function RateComparisonChart({ rateComparison }) {
  // Transform data for Recharts
  const maxYear = Math.max(...rateComparison[0].data.map(d => d.year));
  const data = [];

  for (let year = 1; year <= maxYear; year++) {
    const yearData = { year };
    rateComparison.forEach(scenario => {
      const dataPoint = scenario.data.find(d => d.year === year);
      if (dataPoint) {
        yearData[`rate${scenario.rate}`] = dataPoint.balance;
      }
    });
    data.push(yearData);
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
            Year {payload[0].payload.year}
          </p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        Interest Rate Scenarios
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="year"
            stroke="#6b7280"
            label={{ value: 'Years', position: 'insideBottom', offset: -5 }}
          />
          <YAxis
            stroke="#6b7280"
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            label={{ value: 'Balance', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          {rateComparison.map((scenario, index) => (
            <Line
              key={scenario.rate}
              type="monotone"
              dataKey={`rate${scenario.rate}`}
              stroke={COLORS[index]}
              strokeWidth={2}
              dot={false}
              name={`${scenario.rate}% Return`}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
        Compare how different annual returns affect your final balance. Higher returns dramatically increase long-term wealth.
      </p>
    </div>
  );
}
