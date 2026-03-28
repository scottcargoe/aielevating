'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { useBudget } from '@/context/BudgetContext';
import { formatCurrency } from '@/lib/utils';
import { ProgressBar } from '@/components/ui/ProgressBar';

export function BudgetOverview() {
  const { totalBudget, totalSpent } = useBudget();
  const remaining = totalBudget - totalSpent;
  const pct = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  return (
    <GlassCard className="relative overflow-hidden mb-6">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#00D68F]/5 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="flex items-center justify-between mb-2">
        <p className="text-[#555570] text-xs font-semibold uppercase tracking-widest">
          March 2026
        </p>
        <p className="text-[#8888AA] text-xs">{Math.round(pct)}% spent</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-5 mt-4">
        <div>
          <p className="text-[#8888AA] text-xs mb-1">Total Budget</p>
          <p className="text-white text-xl font-black">{formatCurrency(totalBudget)}</p>
        </div>
        <div>
          <p className="text-[#8888AA] text-xs mb-1">Total Spent</p>
          <p className="text-white text-xl font-black">{formatCurrency(totalSpent)}</p>
        </div>
        <div>
          <p className="text-[#8888AA] text-xs mb-1">Remaining</p>
          <p
            className="text-xl font-black"
            style={{ color: remaining >= 0 ? '#00D68F' : '#FF4757' }}
          >
            {formatCurrency(Math.abs(remaining))}
          </p>
        </div>
      </div>

      <ProgressBar value={pct} color="#00D68F" />
    </GlassCard>
  );
}
