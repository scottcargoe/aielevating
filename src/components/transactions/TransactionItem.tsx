'use client';

import { motion } from 'framer-motion';
import { getCategoryById } from '@/data/categories';
import { formatCurrency } from '@/lib/utils';
import { TransactionBadge } from './TransactionBadge';
import type { Transaction } from '@/types';
import { cardVariants } from '@/lib/animations';

interface TransactionItemProps {
  transaction: Transaction;
}

export function TransactionItem({ transaction: t }: TransactionItemProps) {
  const cat = getCategoryById(t.categoryId);

  return (
    <motion.div
      variants={cardVariants}
      className="flex items-center gap-3 py-3 px-1 hover:bg-white/3 rounded-xl transition-colors group"
    >
      {/* Emoji */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
        style={{ backgroundColor: `${cat.color}20` }}
      >
        {cat.emoji}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-semibold truncate">{t.merchant ?? t.name}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <TransactionBadge categoryId={t.categoryId} />
          {t.note && <span className="text-[#555570] text-xs truncate">{t.note}</span>}
        </div>
      </div>

      {/* Amount + Date */}
      <div className="text-right flex-shrink-0">
        <p
          className="text-sm font-bold"
          style={{ color: t.type === 'credit' ? '#00D68F' : '#F0F0F5' }}
        >
          {t.type === 'credit' ? '+' : '-'}{formatCurrency(t.amount)}
        </p>
        <p className="text-[#555570] text-xs mt-0.5">
          {new Date(t.date).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })}
        </p>
      </div>
    </motion.div>
  );
}
