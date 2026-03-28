'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { useTransactions } from '@/context/TransactionContext';
import { formatCurrency } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export function BalanceSummary() {
  const { transactions } = useTransactions();

  // Use March 2026 data
  const marchTxns = transactions.filter(t => t.date.startsWith('2026-03'));
  const income = marchTxns.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0);
  const expenses = marchTxns.filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0);
  const savingsRate = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;

  return (
    <GlassCard className="h-full">
      <p className="text-[#555570] text-xs font-semibold uppercase tracking-widest mb-5">
        March 2026
      </p>

      <div className="grid grid-cols-2 gap-4 mb-5">
        {/* Income */}
        <div className="bg-[#00D68F]/8 rounded-xl p-4 border border-[#00D68F]/10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-[#00D68F]/20 flex items-center justify-center">
              <ArrowUpRight size={14} className="text-[#00D68F]" />
            </div>
            <span className="text-[#8888AA] text-xs font-medium">Income</span>
          </div>
          <p className="text-white text-xl font-bold">{formatCurrency(income)}</p>
        </div>

        {/* Expenses */}
        <div className="bg-[#FF4757]/8 rounded-xl p-4 border border-[#FF4757]/10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-[#FF4757]/20 flex items-center justify-center">
              <ArrowDownRight size={14} className="text-[#FF4757]" />
            </div>
            <span className="text-[#8888AA] text-xs font-medium">Expenses</span>
          </div>
          <p className="text-white text-xl font-bold">{formatCurrency(expenses)}</p>
        </div>
      </div>

      {/* Savings bar */}
      <div className="flex items-center justify-between">
        <span className="text-[#8888AA] text-sm">Savings rate</span>
        <Badge variant="positive">{savingsRate}% saved</Badge>
      </div>

      <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full gradient-green transition-all duration-1000"
          style={{ width: `${Math.min(savingsRate, 100)}%` }}
        />
      </div>
    </GlassCard>
  );
}
