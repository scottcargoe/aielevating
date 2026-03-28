'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { NAV_ITEMS } from '@/lib/constants';
import {
  LayoutDashboard,
  PieChart,
  ArrowLeftRight,
  Target,
  Settings,
} from 'lucide-react';

const iconMap = {
  LayoutDashboard,
  PieChart,
  ArrowLeftRight,
  Target,
  Settings,
};

interface MobileNavProps {
  className?: string;
}

export function MobileNav({ className }: MobileNavProps) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        'fixed bottom-0 left-0 right-0 z-40 glass border-t border-white/5',
        'flex items-center justify-around px-2 py-2 safe-area-pb',
        className
      )}
    >
      {NAV_ITEMS.map(item => {
        const Icon = iconMap[item.icon as keyof typeof iconMap];
        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

        return (
          <Link
            key={item.href}
            href={item.href}
            className="relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl"
          >
            <div className={cn('relative flex items-center justify-center')}>
              {isActive && (
                <motion.div
                  layoutId="mobile-active"
                  className="absolute inset-0 rounded-lg bg-[#00D68F]/10"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
              {Icon && (
                <Icon
                  size={22}
                  className={cn(
                    'relative transition-colors',
                    isActive ? 'text-[#00D68F]' : 'text-[#555570]'
                  )}
                />
              )}
            </div>
            {isActive && (
              <span className="text-[10px] font-semibold text-[#00D68F] leading-tight">
                {item.label}
              </span>
            )}
            {isActive && (
              <div className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-[#00D68F]" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
