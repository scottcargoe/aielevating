'use client';

import Link from 'next/link';
import { GlassCard } from '@/components/ui/GlassCard';
import { useTransactions } from '@/context/TransactionContext';
import { getCategoryById } from '@/data/categories';
import { formatCurrency } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function RecentTransactions() {
  const { filteredTransactions } = useTransactions();
  const recent = filteredTransactions.slice(0, 5);

  return (
    <GlassCard className="h-full">
      <div className="flex items-center justify-between mb-5">
        <p className="text-[#555570] text-xs font-semibold uppercase tracking-widest">
          Recent
        </p>
        <Link
          href="/transactions"
          className="flex items-center gap-1 text-xs text-[#00D68F] font-semibold hover:opacity-80 transition-opacity"
        >
          View all <ArrowRight size={12} />
        </Link>
      </div>

      <div className="space-y-3">
        {recent.map((t, i) => {
          const cat = getCategoryById(t.categoryId);
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className="flex items-center gap-3"
            >
              {/* Emoji pill */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                style={{ backgroundColor: `${cat.color}20` }}
              >
                {cat.emoji}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold truncate">{t.merchant ?? t.name}</p>
                <p className="text-[#555570] text-xs">{cat.label}</p>
              </div>

              <div className="text-right flex-shrink-0">
                <p
                  className="text-sm font-bold"
                  style={{ color: t.type === 'credit' ? '#00D68F' : '#F0F0F5' }}
                >
                  {t.type === 'credit' ? '+' : '-'}{formatCurrency(t.amount)}
                </p>
                <p className="text-[#555570] text-xs">
                  {new Date(t.date).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
