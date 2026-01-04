'use client';

import React from 'react';
import { ExpenseCategory, CATEGORIES } from '@/types';
import { formatDateInput } from '@/utils/expense-utils';
import Input from './ui/Input';
import Select from './ui/Select';

interface ExpenseFiltersProps {
  category: ExpenseCategory | 'All';
  dateFrom: string;
  dateTo: string;
  searchQuery: string;
  onCategoryChange: (category: ExpenseCategory | 'All') => void;
  onDateFromChange: (date: string) => void;
  onDateToChange: (date: string) => void;
  onSearchChange: (query: string) => void;
  onReset: () => void;
}

export default function ExpenseFilters({
  category,
  dateFrom,
  dateTo,
  searchQuery,
  onCategoryChange,
  onDateFromChange,
  onDateToChange,
  onSearchChange,
  onReset,
}: ExpenseFiltersProps) {
  const categoryOptions = [
    { value: 'All', label: 'All Categories' },
    ...CATEGORIES.map((cat) => ({ value: cat, label: cat })),
  ];

  const hasActiveFilters =
    category !== 'All' || dateFrom !== '' || dateTo !== '' || searchQuery !== '';

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            Reset Filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          type="text"
          placeholder="Search expenses..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full"
        />

        <Select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value as ExpenseCategory | 'All')}
          options={categoryOptions}
        />

        <Input
          type="date"
          label="From Date"
          value={dateFrom}
          onChange={(e) => onDateFromChange(e.target.value)}
          max={dateTo || formatDateInput(new Date().toISOString())}
        />

        <Input
          type="date"
          label="To Date"
          value={dateTo}
          onChange={(e) => onDateToChange(e.target.value)}
          min={dateFrom}
          max={formatDateInput(new Date().toISOString())}
        />
      </div>
    </div>
  );
}
