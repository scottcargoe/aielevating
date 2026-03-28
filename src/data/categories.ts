export const CATEGORIES = [
  { id: 'food', label: 'Food & Drink', emoji: '🍜', color: '#FF6B6B' },
  { id: 'transport', label: 'Transport', emoji: '🚇', color: '#4ECDC4' },
  { id: 'entertainment', label: 'Entertainment', emoji: '🎮', color: '#9B5DE5' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️', color: '#F72585' },
  { id: 'health', label: 'Health', emoji: '💊', color: '#00D68F' },
  { id: 'housing', label: 'Housing', emoji: '🏠', color: '#FFB627' },
  { id: 'subscriptions', label: 'Subscriptions', emoji: '📱', color: '#00B4D8' },
  { id: 'fitness', label: 'Fitness', emoji: '🏋️', color: '#FF9F43' },
  { id: 'education', label: 'Education', emoji: '📚', color: '#54A0FF' },
  { id: 'income', label: 'Income', emoji: '💰', color: '#00D68F' },
];

export function getCategoryById(id: string) {
  return CATEGORIES.find(c => c.id === id) ?? CATEGORIES[0];
}
