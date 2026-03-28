'use client';

import { getCategoryById } from '@/data/categories';

interface TransactionBadgeProps {
  categoryId: string;
}

export function TransactionBadge({ categoryId }: TransactionBadgeProps) {
  const cat = getCategoryById(categoryId);

  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
      style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
    >
      {cat.emoji} {cat.label}
    </span>
  );
}
