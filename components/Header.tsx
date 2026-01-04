'use client';

import React from 'react';

interface HeaderProps {
  currentView: 'dashboard' | 'expenses';
  onViewChange: (view: 'dashboard' | 'expenses') => void;
  onAddExpense: () => void;
}

export default function Header({
  currentView,
  onViewChange,
  onAddExpense,
}: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center text-white text-xl font-bold">
              💰
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Expense Tracker
              </h1>
              <p className="text-xs text-gray-500">
                Manage your personal finances
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            <button
              onClick={() => onViewChange('dashboard')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                currentView === 'dashboard'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => onViewChange('expenses')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                currentView === 'expenses'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              All Expenses
            </button>
          </nav>

          {/* Add Expense Button */}
          <button
            onClick={onAddExpense}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2"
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
            <span className="hidden sm:inline">Add Expense</span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex gap-2 pb-3">
          <button
            onClick={() => onViewChange('dashboard')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              currentView === 'dashboard'
                ? 'bg-primary-600 text-white'
                : 'text-gray-700 bg-gray-100'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => onViewChange('expenses')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              currentView === 'expenses'
                ? 'bg-primary-600 text-white'
                : 'text-gray-700 bg-gray-100'
            }`}
          >
            All Expenses
          </button>
        </div>
      </div>
    </header>
  );
}
