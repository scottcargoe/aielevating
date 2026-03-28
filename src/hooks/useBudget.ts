'use client';

import { useMemo } from 'react';
import { useBudget as useBudgetContext } from '@/context/BudgetContext';

export function useBudget() {
  const ctx = useBudgetContext();

  const overBudgetCount = useMemo(
    () => ctx.categories.filter(c => c.spent > c.limit).length,
    [ctx.categories]
  );

  const budgetHealthScore = useMemo(() => {
    const underBudget = ctx.categories.filter(c => c.spent <= c.limit).length;
    return Math.round((underBudget / ctx.categories.length) * 100);
  }, [ctx.categories]);

  return { ...ctx, overBudgetCount, budgetHealthScore };
}
