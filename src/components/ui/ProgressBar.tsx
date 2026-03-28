'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number; // 0-100+
  color?: string;
  className?: string;
}

export function ProgressBar({ value, color = '#00D68F', className }: ProgressBarProps) {
  const clamped = Math.min(value, 100);
  const isOver = value > 100;
  const barColor = isOver ? '#FF4757' : value > 80 ? '#FFB627' : color;

  return (
    <div className={cn('h-2 rounded-full bg-white/10 overflow-hidden', className)}>
      <motion.div
        className="h-full rounded-full"
        style={{ backgroundColor: barColor, boxShadow: `0 0 8px ${barColor}60` }}
        initial={{ width: '0%' }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
      />
    </div>
  );
}
