'use client';

import { useMemo } from 'react';
import { useGoals as useGoalsContext } from '@/context/GoalsContext';

export function useGoals() {
  const ctx = useGoalsContext();

  const totalSaved = useMemo(
    () => ctx.goals.reduce((s, g) => s + g.currentAmount, 0),
    [ctx.goals]
  );

  const completionPercentages = useMemo(
    () =>
      ctx.goals.map(g => ({
        id: g.id,
        name: g.name,
        pct: g.targetAmount > 0 ? (g.currentAmount / g.targetAmount) * 100 : 0,
      })),
    [ctx.goals]
  );

  const completedCount = useMemo(
    () => ctx.goals.filter(g => g.currentAmount >= g.targetAmount).length,
    [ctx.goals]
  );

  return { ...ctx, totalSaved, completionPercentages, completedCount };
}
