'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

type ButtonVariant = 'primary' | 'ghost' | 'danger';

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'gradient-green text-white font-semibold shadow-lg',
  ghost: 'bg-white/5 hover:bg-white/10 text-[#8888AA] hover:text-white border border-white/10',
  danger: 'bg-[#FF4757]/15 hover:bg-[#FF4757]/25 text-[#FF4757] border border-[#FF4757]/20',
};

export function Button({
  children,
  variant = 'ghost',
  className,
  onClick,
  type = 'button',
  disabled,
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-colors duration-200',
        variantStyles[variant],
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
      onClick={onClick}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}
