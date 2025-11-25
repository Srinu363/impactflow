import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({
  title = '',
  value = '',
  change,
  icon: Icon,
  color = 'primary',
}) {
  const colors = {
    primary: 'text-primary bg-primary/10',
    green: 'text-green-600 bg-green-100 dark:bg-green-900/20',
    blue: 'text-blue-600 bg-blue-100 dark:bg-blue-900/20',
    purple: 'text-purple-600 bg-purple-100 dark:bg-purple-900/20',
  };

  const colorClass = colors[color] || colors.primary;
  const isPositive = typeof change === 'number' ? change >= 0 : null;
  const absChange = typeof change === 'number' ? Math.abs(change) : null;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">{value}</p>
        </div>

        {Icon && (
          <div
            className={`p-2 rounded-md ${colorClass} flex items-center justify-center`}
            aria-hidden="true"
          >
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>

      {typeof change === 'number' && (
        <div className="mt-3 flex items-center gap-2 text-sm">
          {isPositive ? (
            <TrendingUp className="w-4 h-4 text-green-600" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-600" />
          )}

          <span className={`font-medium ${isPositive ? 'text-green-700' : 'text-red-700'}`}>
            {isPositive ? '+' : '-'}
            {absChange}
            %
          </span>

          <span className="text-gray-500 dark:text-gray-400">vs last month</span>
        </div>
      )}
    </div>
  );
}
