'use client';

import { cn } from '@/lib/utils';

type GradientVariant = 'green' | 'purple' | 'gold';

interface GradientTextProps {
  children: React.ReactNode;
  variant?: GradientVariant;
  className?: string;
}

const variantClass: Record<GradientVariant, string> = {
  green: 'gradient-text-green',
  purple: 'gradient-text-purple',
  gold: 'gradient-text-gold',
};

export function GradientText({ children, variant = 'green', className }: GradientTextProps) {
  return (
    <span className={cn(variantClass[variant], className)}>
      {children}
    </span>
  );
}
