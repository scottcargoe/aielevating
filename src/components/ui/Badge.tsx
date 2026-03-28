'use client';

import { cn } from '@/lib/utils';

type BadgeVariant = 'positive' | 'negative' | 'warning' | 'default' | 'purple' | 'teal';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  positive: 'bg-[#00D68F]/15 text-[#00D68F]',
  negative: 'bg-[#FF4757]/15 text-[#FF4757]',
  warning: 'bg-[#FFB627]/15 text-[#FFB627]',
  default: 'bg-white/10 text-[#8888AA]',
  purple: 'bg-[#9B5DE5]/15 text-[#9B5DE5]',
  teal: 'bg-[#00B4D8]/15 text-[#00B4D8]',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
