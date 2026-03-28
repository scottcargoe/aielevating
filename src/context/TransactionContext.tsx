'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import type { Transaction } from '@/types';
import { MOCK_TRANSACTIONS } from '@/data/mockTransactions';

interface TransactionFilters {
  search: string;
  categoryId: string | null;
}

interface SpendingEntry {
  categoryId: string;
  total: number;
}

interface TransactionContextValue {
  transactions: Transaction[];
  filters: TransactionFilters;
  filteredTransactions: Transaction[];
  spendingByCategory: SpendingEntry[];
  setSearch: (s: string) => void;
  setCategoryFilter: (id: string | null) => void;
}

const TransactionContext = createContext<TransactionContextValue | null>(null);

export function TransactionProvider({ children }: { children: React.ReactNode }) {
  const [transactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [filters, setFilters] = useState<TransactionFilters>({ search: '', categoryId: null });

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => {
        const matchSearch = !filters.search || t.name.toLowerCase().includes(filters.search.toLowerCase()) || (t.merchant?.toLowerCase().includes(filters.search.toLowerCase()) ?? false);
        const matchCategory = !filters.categoryId || t.categoryId === filters.categoryId;
        return matchSearch && matchCategory;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, filters]);

  const spendingByCategory = useMemo<SpendingEntry[]>(() => {
    const map: Record<string, number> = {};
    transactions.forEach(t => {
      if (t.type === 'debit') {
        map[t.categoryId] = (map[t.categoryId] ?? 0) + t.amount;
      }
    });
    return Object.entries(map).map(([categoryId, total]) => ({ categoryId, total }));
  }, [transactions]);

  function setSearch(s: string) {
    setFilters(prev => ({ ...prev, search: s }));
  }

  function setCategoryFilter(id: string | null) {
    setFilters(prev => ({ ...prev, categoryId: id }));
  }

  return (
    <TransactionContext.Provider value={{ transactions, filters, filteredTransactions, spendingByCategory, setSearch, setCategoryFilter }}>
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const ctx = useContext(TransactionContext);
  if (!ctx) throw new Error('useTransactions must be used within TransactionProvider');
  return ctx;
}
