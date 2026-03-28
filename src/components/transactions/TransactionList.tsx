'use client';

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { useTransactions } from '@/context/TransactionContext';
import { TransactionItem } from './TransactionItem';
import { GlassCard } from '@/components/ui/GlassCard';
import { containerVariants } from '@/lib/animations';

export function TransactionList() {
  const { filteredTransactions } = useTransactions();

  // Group by date
  const grouped = useMemo(() => {
    const map = new Map<string, typeof filteredTransactions>();
    filteredTransactions.forEach(t => {
      const key = t.date;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(t);
    });
    // Sort dates descending
    return Array.from(map.entries()).sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime());
  }, [filteredTransactions]);

  if (grouped.length === 0) {
    return (
      <GlassCard className="text-center py-12">
        <p className="text-4xl mb-3">🔍</p>
        <p className="text-white font-semibold">No transactions found</p>
        <p className="text-[#555570] text-sm mt-1">Try adjusting your search or filters</p>
      </GlassCard>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={JSON.stringify(filteredTransactions.map(t => t.id))}
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        {grouped.map(([dateStr, txns]) => (
          <GlassCard key={dateStr} className="p-0 overflow-hidden">
            {/* Date header */}
            <div className="px-6 py-3 border-b border-white/5">
              <p className="text-[#555570] text-xs font-semibold uppercase tracking-widest">
                {format(new Date(dateStr), 'EEEE, MMM d')}
              </p>
            </div>
            {/* Items */}
            <div className="px-4 py-2 divide-y divide-white/5">
              {txns.map(t => (
                <TransactionItem key={t.id} transaction={t} />
              ))}
            </div>
          </GlassCard>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
