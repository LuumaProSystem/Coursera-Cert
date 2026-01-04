'use client';

import React from 'react';
import { ExpenseSummary } from '@/types';
import { formatCurrency } from '@/utils/expense-utils';
import Card from './ui/Card';
import { CATEGORY_ICONS } from '@/types';

interface SummaryCardsProps {
  summary: ExpenseSummary;
}

export default function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    {
      title: 'Total Expenses',
      value: formatCurrency(summary.totalExpenses),
      icon: '💰',
      color: 'bg-blue-500',
      description: `${summary.expenseCount} total transactions`,
    },
    {
      title: 'This Month',
      value: formatCurrency(summary.monthlyTotal),
      icon: '📅',
      color: 'bg-green-500',
      description: 'Current month spending',
    },
    {
      title: 'Average Expense',
      value: formatCurrency(summary.averageExpense),
      icon: '📊',
      color: 'bg-purple-500',
      description: 'Per transaction average',
    },
    {
      title: 'Top Category',
      value: summary.topCategory
        ? `${CATEGORY_ICONS[summary.topCategory.category]} ${summary.topCategory.category}`
        : 'No data',
      icon: '🏆',
      color: 'bg-orange-500',
      description: summary.topCategory
        ? formatCurrency(summary.topCategory.amount)
        : 'Add expenses to see',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <Card key={index} className="relative overflow-hidden" hover>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600 mb-1">
                {card.title}
              </p>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {card.value}
              </h3>
              <p className="text-xs text-gray-500">{card.description}</p>
            </div>
            <div
              className={`${card.color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl`}
            >
              {card.icon}
            </div>
          </div>
          <div
            className={`absolute bottom-0 left-0 right-0 h-1 ${card.color}`}
          />
        </Card>
      ))}
    </div>
  );
}
