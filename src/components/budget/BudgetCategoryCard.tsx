'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency } from '@/lib/utils';
import type { BudgetCategory } from '@/types';
import { cardVariants } from '@/lib/animations';

interface BudgetCategoryCardProps {
  category: BudgetCategory;
}

export function BudgetCategoryCard({ category }: BudgetCategoryCardProps) {
  const pct = category.limit > 0 ? (category.spent / category.limit) * 100 : 0;
  const isOver = category.spent > category.limit;
  const isAtLimit = category.spent === category.limit;
  const overAmount = category.spent - category.limit;

  return (
    <motion.div variants={cardVariants}>
      <GlassCard
        hover
        glow={isOver ? '#FF4757' : isAtLimit ? '#FFB627' : category.color}
        className={
          isOver
            ? 'border-[#FF4757]/30'
            : isAtLimit
            ? 'border-[#FFB627]/30'
            : 'border-white/8'
        }
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ backgroundColor: `${category.color}20` }}
            >
              {category.emoji}
            </div>
            <div>
              <p className="text-white font-semibold text-sm">{category.label}</p>
              <p className="text-[#555570] text-xs">{Math.round(pct)}% used</p>
            </div>
          </div>

          {isOver ? (
            <Badge variant="negative">Over by {formatCurrency(overAmount)}</Badge>
          ) : isAtLimit ? (
            <Badge variant="warning">At limit</Badge>
          ) : null}
        </div>

        {/* Progress */}
        <ProgressBar value={pct} color={category.color} className="mb-3" />

        {/* Amounts */}
        <div className="flex items-center justify-between">
          <span className="text-white text-sm font-bold">{formatCurrency(category.spent)}</span>
          <span className="text-[#555570] text-xs">of {formatCurrency(category.limit)}</span>
        </div>
      </GlassCard>
    </motion.div>
  );
}
