'use client';

import React, { useState, useMemo } from 'react';
import { Expense, ExpenseCategory } from '@/types';
import { filterExpenses, sortExpenses, downloadCSV } from '@/utils/expense-utils';
import ExpenseFilters from './ExpenseFilters';
import ExpenseItem from './ExpenseItem';
import Button from './ui/Button';
import Modal from './ui/Modal';
import ExpenseForm from './ExpenseForm';

interface ExpenseListProps {
  expenses: Expense[];
  onUpdate: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export default function ExpenseList({
  expenses,
  onUpdate,
  onDelete,
}: ExpenseListProps) {
  const [category, setCategory] = useState<ExpenseCategory | 'All'>('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'amount' | 'category'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const filteredExpenses = useMemo(() => {
    const filtered = filterExpenses(expenses, {
      category: category === 'All' ? undefined : category,
      dateFrom,
      dateTo,
      searchQuery,
    });

    return sortExpenses(filtered, sortBy, sortOrder);
  }, [expenses, category, dateFrom, dateTo, searchQuery, sortBy, sortOrder]);

  const handleReset = () => {
    setCategory('All');
    setDateFrom('');
    setDateTo('');
    setSearchQuery('');
  };

  const handleSort = (field: 'date' | 'amount' | 'category') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const handleExport = () => {
    const expensesToExport = filteredExpenses.length > 0 ? filteredExpenses : expenses;
    downloadCSV(expensesToExport);
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
  };

  const handleUpdateExpense = (updatedExpense: Expense) => {
    onUpdate(updatedExpense);
    setEditingExpense(null);
  };

  return (
    <div>
      <ExpenseFilters
        category={category}
        dateFrom={dateFrom}
        dateTo={dateTo}
        searchQuery={searchQuery}
        onCategoryChange={setCategory}
        onDateFromChange={setDateFrom}
        onDateToChange={setDateTo}
        onSearchChange={setSearchQuery}
        onReset={handleReset}
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Expenses</h2>
            <p className="text-sm text-gray-600 mt-1">
              Showing {filteredExpenses.length} of {expenses.length} expenses
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Sort Controls */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <div className="flex gap-1">
                <button
                  onClick={() => handleSort('date')}
                  className={`px-3 py-1 text-sm rounded ${
                    sortBy === 'date'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Date {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
                </button>
                <button
                  onClick={() => handleSort('amount')}
                  className={`px-3 py-1 text-sm rounded ${
                    sortBy === 'amount'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Amount {sortBy === 'amount' && (sortOrder === 'asc' ? '↑' : '↓')}
                </button>
                <button
                  onClick={() => handleSort('category')}
                  className={`px-3 py-1 text-sm rounded ${
                    sortBy === 'category'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Category {sortBy === 'category' && (sortOrder === 'asc' ? '↑' : '↓')}
                </button>
              </div>
            </div>

            <Button onClick={handleExport} variant="secondary" size="sm">
              Export CSV
            </Button>
          </div>
        </div>

        {/* Expense List */}
        {filteredExpenses.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No expenses found
            </h3>
            <p className="text-gray-600">
              {expenses.length === 0
                ? 'Start tracking your expenses by adding your first one!'
                : 'Try adjusting your filters to see more results.'}
            </p>
          </div>
        ) : (
          <div className="space-y-0">
            {filteredExpenses.map((expense) => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                onEdit={handleEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={editingExpense !== null}
        onClose={() => setEditingExpense(null)}
        title="Edit Expense"
        size="md"
      >
        {editingExpense && (
          <ExpenseForm
            initialData={editingExpense}
            onSubmit={handleUpdateExpense}
            onCancel={() => setEditingExpense(null)}
            submitLabel="Update Expense"
          />
        )}
      </Modal>
    </div>
  );
}
