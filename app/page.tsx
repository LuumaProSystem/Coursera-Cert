'use client';

import React, { useState, useEffect } from 'react';
import { Expense } from '@/types';
import { storage } from '@/lib/storage';
import { calculateSummary } from '@/utils/expense-utils';
import Header from '@/components/Header';
import Modal from '@/components/ui/Modal';
import ExpenseForm from '@/components/ExpenseForm';
import SummaryCards from '@/components/SummaryCards';
import CategoryChart from '@/components/CategoryChart';
import RecentExpenses from '@/components/RecentExpenses';
import ExpenseList from '@/components/ExpenseList';
import Loading from '@/components/ui/Loading';

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'dashboard' | 'expenses'>('dashboard');

  // Load expenses from localStorage on mount
  useEffect(() => {
    const loadedExpenses = storage.getExpenses();
    setExpenses(loadedExpenses);
    setIsLoading(false);
  }, []);

  const handleAddExpense = (expense: Expense) => {
    const newExpenses = storage.addExpense(expense);
    setExpenses(newExpenses);
    setIsAddModalOpen(false);
  };

  const handleUpdateExpense = (updatedExpense: Expense) => {
    const newExpenses = storage.updateExpense(updatedExpense.id, updatedExpense);
    setExpenses(newExpenses);
  };

  const handleDeleteExpense = (id: string) => {
    const newExpenses = storage.deleteExpense(id);
    setExpenses(newExpenses);
  };

  const summary = calculateSummary(expenses);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text="Loading your expenses..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        onAddExpense={() => setIsAddModalOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' ? (
          <>
            {/* Summary Cards */}
            <SummaryCards summary={summary} />

            {/* Charts and Recent Expenses */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <CategoryChart categoryTotals={summary.categoryTotals} />
              <RecentExpenses
                expenses={expenses}
                onViewAll={() => setCurrentView('expenses')}
              />
            </div>

            {/* Quick Stats */}
            {expenses.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Quick Insights
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
                    <p className="text-sm font-medium text-blue-900 mb-1">
                      Largest Expense
                    </p>
                    <p className="text-2xl font-bold text-blue-900">
                      $
                      {Math.max(...expenses.map((e) => e.amount)).toFixed(2)}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
                    <p className="text-sm font-medium text-green-900 mb-1">
                      Smallest Expense
                    </p>
                    <p className="text-2xl font-bold text-green-900">
                      $
                      {Math.min(...expenses.map((e) => e.amount)).toFixed(2)}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
                    <p className="text-sm font-medium text-purple-900 mb-1">
                      Total Transactions
                    </p>
                    <p className="text-2xl font-bold text-purple-900">
                      {expenses.length}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Welcome Message for New Users */}
            {expenses.length === 0 && (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Welcome to Expense Tracker!
                </h2>
                <p className="text-gray-600 mb-6">
                  Start managing your finances by adding your first expense.
                </p>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-all inline-flex items-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M12 4v16m8-8H4" />
                  </svg>
                  Add Your First Expense
                </button>
              </div>
            )}
          </>
        ) : (
          <ExpenseList
            expenses={expenses}
            onUpdate={handleUpdateExpense}
            onDelete={handleDeleteExpense}
          />
        )}
      </main>

      {/* Add Expense Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Expense"
        size="md"
      >
        <ExpenseForm
          onSubmit={handleAddExpense}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>
              Built with Next.js 14, TypeScript, and Tailwind CSS
            </p>
            <p className="mt-1">
              Your data is stored locally in your browser
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
