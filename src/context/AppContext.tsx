'use client';

import { ThemeProvider } from './ThemeContext';
import { BudgetProvider } from './BudgetContext';
import { TransactionProvider } from './TransactionContext';
import { GoalsProvider } from './GoalsContext';

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <BudgetProvider>
        <TransactionProvider>
          <GoalsProvider>
            {children}
          </GoalsProvider>
        </TransactionProvider>
      </BudgetProvider>
    </ThemeProvider>
  );
}
