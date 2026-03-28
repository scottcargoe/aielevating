'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function GlassCard({ children, className, hover, glow, onClick, style }: GlassCardProps) {
  return (
    <motion.div
      className={cn('glass rounded-2xl p-6', onClick ? 'cursor-pointer' : '', className)}
      style={
        glow
          ? { boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 40px ${glow}26`, ...style }
          : style
      }
      whileHover={hover ? { scale: 1.01, transition: { duration: 0.2 } } : undefined}
      whileTap={hover && onClick ? { scale: 0.99 } : undefined}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
