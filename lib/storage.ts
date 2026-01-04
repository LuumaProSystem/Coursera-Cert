import { Expense } from '@/types';

const STORAGE_KEY = 'expense-tracker-data';

export const storage = {
  getExpenses(): Expense[] {
    if (typeof window === 'undefined') return [];

    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  saveExpenses(expenses: Expense[]): void {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },

  addExpense(expense: Expense): Expense[] {
    const expenses = this.getExpenses();
    const newExpenses = [expense, ...expenses];
    this.saveExpenses(newExpenses);
    return newExpenses;
  },

  updateExpense(id: string, updatedExpense: Partial<Expense>): Expense[] {
    const expenses = this.getExpenses();
    const newExpenses = expenses.map((expense) =>
      expense.id === id
        ? { ...expense, ...updatedExpense, updatedAt: new Date().toISOString() }
        : expense
    );
    this.saveExpenses(newExpenses);
    return newExpenses;
  },

  deleteExpense(id: string): Expense[] {
    const expenses = this.getExpenses();
    const newExpenses = expenses.filter((expense) => expense.id !== id);
    this.saveExpenses(newExpenses);
    return newExpenses;
  },

  clearAll(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
  },
};
