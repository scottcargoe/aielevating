'use client';

import { motion } from 'framer-motion';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency } from '@/lib/utils';
import type { Goal } from '@/types';
import { cardVariants } from '@/lib/animations';
import { CalendarDays } from 'lucide-react';

interface GoalCardProps {
  goal: Goal;
}

export function GoalCard({ goal }: GoalCardProps) {
  const pct = goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0;
  const isComplete = goal.currentAmount >= goal.targetAmount;
  const timeLeft = formatDistanceToNow(parseISO(goal.targetDate), { addSuffix: true });

  return (
    <motion.div variants={cardVariants}>
      <GlassCard
        hover
        glow={isComplete ? '#00D68F' : goal.color}
        className="relative overflow-hidden"
        style={{
          borderTop: `2px solid ${goal.color}`,
        } as React.CSSProperties}
      >
        {/* Background glow */}
        <div
          className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{ backgroundColor: goal.color, transform: 'translate(30%, -30%)' }}
        />

        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
              style={{ backgroundColor: `${goal.color}20` }}
            >
              {goal.emoji}
            </div>
            <div>
              <p className="text-white font-bold text-base">{goal.name}</p>
              {goal.description && (
                <p className="text-[#555570] text-xs mt-0.5 leading-relaxed max-w-[200px] truncate">
                  {goal.description}
                </p>
              )}
            </div>
          </div>

          {isComplete && <Badge variant="positive">Achieved! 🎉</Badge>}
        </div>

        {/* Progress */}
        <div className="mb-3">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-white font-semibold">{formatCurrency(goal.currentAmount)}</span>
            <span className="text-[#555570]">{formatCurrency(goal.targetAmount)}</span>
          </div>
          <ProgressBar value={pct} color={goal.color} />
          <p className="text-right text-[#8888AA] text-xs mt-1">{Math.round(pct)}%</p>
        </div>

        {/* Target date */}
        <div className="flex items-center gap-1.5">
          <CalendarDays size={12} className="text-[#555570]" />
          <span className="text-[#8888AA] text-xs">
            {isComplete ? 'Goal completed!' : `Target ${timeLeft}`}
          </span>
        </div>
      </GlassCard>
    </motion.div>
  );
}
