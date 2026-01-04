'use client';

import React, { useState, useEffect } from 'react';
import { Expense, ExpenseCategory, CATEGORIES } from '@/types';
import { generateId, formatDateInput } from '@/utils/expense-utils';
import Button from './ui/Button';
import Input from './ui/Input';
import Select from './ui/Select';

interface ExpenseFormProps {
  onSubmit: (expense: Expense) => void;
  onCancel?: () => void;
  initialData?: Expense;
  submitLabel?: string;
}

interface FormErrors {
  date?: string;
  amount?: string;
  category?: string;
  description?: string;
}

export default function ExpenseForm({
  onSubmit,
  onCancel,
  initialData,
  submitLabel = 'Add Expense',
}: ExpenseFormProps) {
  const [formData, setFormData] = useState({
    date: initialData?.date ? formatDateInput(initialData.date) : formatDateInput(new Date().toISOString()),
    amount: initialData?.amount.toString() || '',
    category: initialData?.category || 'Food' as ExpenseCategory,
    description: initialData?.description || '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validate date
    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      if (selectedDate > today) {
        newErrors.date = 'Date cannot be in the future';
      }
    }

    // Validate amount
    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else {
      const amount = parseFloat(formData.amount);
      if (isNaN(amount)) {
        newErrors.amount = 'Amount must be a valid number';
      } else if (amount <= 0) {
        newErrors.amount = 'Amount must be greater than 0';
      } else if (amount > 1000000) {
        newErrors.amount = 'Amount cannot exceed $1,000,000';
      }
    }

    // Validate category
    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    // Validate description
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 3) {
      newErrors.description = 'Description must be at least 3 characters';
    } else if (formData.description.length > 200) {
      newErrors.description = 'Description cannot exceed 200 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const expense: Expense = {
      id: initialData?.id || generateId(),
      date: new Date(formData.date).toISOString(),
      amount: parseFloat(formData.amount),
      category: formData.category,
      description: formData.description.trim(),
      createdAt: initialData?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSubmit(expense);

    // Reset form if adding new expense
    if (!initialData) {
      setFormData({
        date: formatDateInput(new Date().toISOString()),
        amount: '',
        category: 'Food',
        description: '',
      });
    }

    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const categoryOptions = CATEGORIES.map((category) => ({
    value: category,
    label: category,
  }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          type="date"
          name="date"
          label="Date"
          value={formData.date}
          onChange={handleChange}
          error={errors.date}
          required
          max={formatDateInput(new Date().toISOString())}
        />

        <Input
          type="number"
          name="amount"
          label="Amount"
          value={formData.amount}
          onChange={handleChange}
          error={errors.amount}
          placeholder="0.00"
          step="0.01"
          min="0"
          required
        />
      </div>

      <Select
        name="category"
        label="Category"
        value={formData.category}
        onChange={handleChange}
        options={categoryOptions}
        error={errors.category}
        required
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
          <span className="text-red-500 ml-1">*</span>
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange as any}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none ${
            errors.description
              ? 'border-red-500 focus:ring-red-500'
              : 'border-gray-300'
          }`}
          rows={3}
          placeholder="Enter a brief description of the expense..."
          maxLength={200}
          required
        />
        <div className="flex justify-between items-center mt-1">
          {errors.description ? (
            <p className="text-sm text-red-600">{errors.description}</p>
          ) : (
            <p className="text-sm text-gray-500">
              {formData.description.length}/200 characters
            </p>
          )}
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button
          type="submit"
          variant="primary"
          fullWidth
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
