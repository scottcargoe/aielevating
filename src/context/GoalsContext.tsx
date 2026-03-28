'use client';

import { createContext, useContext, useState } from 'react';
import type { Goal } from '@/types';
import { MOCK_GOALS } from '@/data/mockGoals';

interface GoalsContextValue {
  goals: Goal[];
  addGoal: (goal: Goal) => void;
  updateGoalAmount: (id: string, amount: number) => void;
  removeGoal: (id: string) => void;
}

const GoalsContext = createContext<GoalsContextValue | null>(null);

export function GoalsProvider({ children }: { children: React.ReactNode }) {
  const [goals, setGoals] = useState<Goal[]>(MOCK_GOALS);

  function addGoal(goal: Goal) {
    setGoals(prev => [...prev, goal]);
  }

  function updateGoalAmount(id: string, amount: number) {
    setGoals(prev => prev.map(g => (g.id === id ? { ...g, currentAmount: amount } : g)));
  }

  function removeGoal(id: string) {
    setGoals(prev => prev.filter(g => g.id !== id));
  }

  return (
    <GoalsContext.Provider value={{ goals, addGoal, updateGoalAmount, removeGoal }}>
      {children}
    </GoalsContext.Provider>
  );
}

export function useGoals() {
  const ctx = useContext(GoalsContext);
  if (!ctx) throw new Error('useGoals must be used within GoalsProvider');
  return ctx;
}
