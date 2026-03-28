import type { BudgetCategory } from '@/types';

export const MOCK_BUDGETS: BudgetCategory[] = [
  { id: 'food', label: 'Food & Drink', emoji: '🍜', limit: 600, spent: 430, color: '#FF6B6B' },
  { id: 'transport', label: 'Transport', emoji: '🚇', limit: 200, spent: 88, color: '#4ECDC4' },
  { id: 'entertainment', label: 'Entertainment', emoji: '🎮', limit: 150, spent: 167, color: '#9B5DE5' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️', limit: 300, spent: 215, color: '#F72585' },
  { id: 'health', label: 'Health', emoji: '💊', limit: 100, spent: 45, color: '#00D68F' },
  { id: 'housing', label: 'Housing', emoji: '🏠', limit: 1800, spent: 1800, color: '#FFB627' },
  { id: 'subscriptions', label: 'Subscriptions', emoji: '📱', limit: 80, spent: 72, color: '#00B4D8' },
  { id: 'fitness', label: 'Fitness', emoji: '🏋️', limit: 60, spent: 60, color: '#FF9F43' },
];
