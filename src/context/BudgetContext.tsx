'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import type { BudgetCategory } from '@/types';
import { MOCK_BUDGETS } from '@/data/mockBudgets';

interface BudgetContextValue {
  categories: BudgetCategory[];
  totalBudget: number;
  totalSpent: number;
  updateBudgetLimit: (id: string, limit: number) => void;
  addCategory: (cat: BudgetCategory) => void;
  removeCategory: (id: string) => void;
}

const BudgetContext = createContext<BudgetContextValue | null>(null);

export function BudgetProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<BudgetCategory[]>(MOCK_BUDGETS);

  const totalBudget = useMemo(() => categories.reduce((s, c) => s + c.limit, 0), [categories]);
  const totalSpent = useMemo(() => categories.reduce((s, c) => s + c.spent, 0), [categories]);

  function updateBudgetLimit(id: string, limit: number) {
    setCategories(prev => prev.map(c => (c.id === id ? { ...c, limit } : c)));
  }

  function addCategory(cat: BudgetCategory) {
    setCategories(prev => [...prev, cat]);
  }

  function removeCategory(id: string) {
    setCategories(prev => prev.filter(c => c.id !== id));
  }

  return (
    <BudgetContext.Provider value={{ categories, totalBudget, totalSpent, updateBudgetLimit, addCategory, removeCategory }}>
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudget() {
  const ctx = useContext(BudgetContext);
  if (!ctx) throw new Error('useBudget must be used within BudgetProvider');
  return ctx;
}
