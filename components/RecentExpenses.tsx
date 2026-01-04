'use client';

import React from 'react';
import { Expense } from '@/types';
import { formatCurrency, formatDate } from '@/utils/expense-utils';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '@/types';
import Card from './ui/Card';

interface RecentExpensesProps {
  expenses: Expense[];
  onViewAll: () => void;
}

export default function RecentExpenses({
  expenses,
  onViewAll,
}: RecentExpensesProps) {
  const recentExpenses = expenses.slice(0, 5);

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Recent Expenses</h3>
        {expenses.length > 5 && (
          <button
            onClick={onViewAll}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            View All
          </button>
        )}
      </div>

      {recentExpenses.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-6xl mb-4">📝</div>
          <p className="text-gray-600">No expenses yet</p>
          <p className="text-sm text-gray-500 mt-2">
            Add your first expense to get started!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {recentExpenses.map((expense) => (
            <div
              key={expense.id}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                  style={{
                    backgroundColor: `${CATEGORY_COLORS[expense.category]}20`,
                  }}
                >
                  {CATEGORY_ICONS[expense.category]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {expense.description}
                  </p>
                  <p className="text-sm text-gray-500">
                    {expense.category} • {formatDate(expense.date)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">
                  {formatCurrency(expense.amount)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
