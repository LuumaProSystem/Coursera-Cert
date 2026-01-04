'use client';

import React from 'react';
import { ExpenseCategory, CATEGORY_COLORS, CATEGORY_ICONS } from '@/types';
import { formatCurrency } from '@/utils/expense-utils';
import Card from './ui/Card';

interface CategoryChartProps {
  categoryTotals: Record<ExpenseCategory, number>;
}

export default function CategoryChart({ categoryTotals }: CategoryChartProps) {
  const total = Object.values(categoryTotals).reduce((sum, val) => sum + val, 0);

  const categoryData = Object.entries(categoryTotals)
    .map(([category, amount]) => ({
      category: category as ExpenseCategory,
      amount,
      percentage: total > 0 ? (amount / total) * 100 : 0,
    }))
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  if (categoryData.length === 0) {
    return (
      <Card>
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Spending by Category
        </h3>
        <div className="text-center py-8">
          <div className="text-6xl mb-4">📊</div>
          <p className="text-gray-600">No expense data available</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <h3 className="text-xl font-bold text-gray-900 mb-6">
        Spending by Category
      </h3>

      {/* Bar Chart */}
      <div className="space-y-4 mb-8">
        {categoryData.map(({ category, amount, percentage }) => (
          <div key={category}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{CATEGORY_ICONS[category]}</span>
                <span className="font-medium text-gray-900">{category}</span>
              </div>
              <div className="text-right">
                <span className="font-bold text-gray-900">
                  {formatCurrency(amount)}
                </span>
                <span className="text-sm text-gray-500 ml-2">
                  ({percentage.toFixed(1)}%)
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: CATEGORY_COLORS[category],
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Pie Chart Visual */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {categoryData.map(({ category, amount, percentage }) => (
          <div
            key={category}
            className="flex items-center gap-2 p-3 rounded-lg"
            style={{ backgroundColor: `${CATEGORY_COLORS[category]}10` }}
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: CATEGORY_COLORS[category] }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-900 truncate">
                {category}
              </p>
              <p className="text-xs text-gray-600">{percentage.toFixed(1)}%</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
