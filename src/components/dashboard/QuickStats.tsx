'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { useBudget } from '@/context/BudgetContext';
import { useTransactions } from '@/context/TransactionContext';
import { getCategoryById } from '@/data/categories';
import { motion } from 'framer-motion';

interface StatItemProps {
  label: string;
  value: string;
  sub?: string;
  accent?: string;
}

function StatItem({ label, value, sub, accent }: StatItemProps) {
  return (
    <motion.div
      className="glass rounded-xl p-4"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <p className="text-[#555570] text-xs font-medium mb-1">{label}</p>
      <p className="text-white font-black text-xl" style={accent ? { color: accent } : {}}>
        {value}
      </p>
      {sub && <p className="text-[#8888AA] text-xs mt-0.5">{sub}</p>}
    </motion.div>
  );
}

export function QuickStats() {
  const { categories } = useBudget();
  const { spendingByCategory } = useTransactions();

  const savingsRate = 32; // computed from context in real app

  // top spending category
  const topSpend = [...spendingByCategory]
    .filter(s => s.categoryId !== 'income')
    .sort((a, b) => b.total - a.total)[0];
  const topCat = topSpend ? getCategoryById(topSpend.categoryId) : null;

  // budget score: ratio of categories under budget
  const underBudget = categories.filter(c => c.spent <= c.limit).length;
  const budgetScore = Math.round((underBudget / categories.length) * 100);

  return (
    <GlassCard className="h-full">
      <p className="text-[#555570] text-xs font-semibold uppercase tracking-widest mb-4">
        Quick Stats
      </p>
      <div className="space-y-3">
        <StatItem
          label="Savings Rate"
          value={`${savingsRate}%`}
          sub="of monthly income"
          accent="#00D68F"
        />
        <StatItem
          label="Top Spend"
          value={topCat ? `${topCat.emoji} ${topCat.label}` : '—'}
          sub={topSpend ? `$${topSpend.total.toFixed(0)} total` : ''}
        />
        <StatItem
          label="Budget Score"
          value={`${budgetScore}/100`}
          sub={`${underBudget}/${categories.length} on track`}
          accent={budgetScore >= 70 ? '#00D68F' : budgetScore >= 50 ? '#FFB627' : '#FF4757'}
        />
      </div>
    </GlassCard>
  );
}
