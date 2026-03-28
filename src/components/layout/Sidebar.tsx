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

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-full w-60 flex flex-col z-40',
        'bg-background-elevated border-r border-white/5',
        className
      )}
    >
      {/* Logo */}
      <div className="p-6 pb-8">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-green flex items-center justify-center shadow-lg shadow-[#00D68F]/20">
            <span className="text-white font-black text-xl leading-none">K</span>
          </div>
          <span className="text-white font-black text-2xl tracking-tight">
            <span className="gradient-text-green">K</span>ash
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1">
        {NAV_ITEMS.map(item => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

          return (
            <Link key={item.href} href={item.href} className="relative block">
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl gradient-green opacity-10"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
              <div
                className={cn(
                  'relative flex items-center gap-3 px-4 py-3 rounded-xl transition-colors duration-200',
                  isActive
                    ? 'text-white'
                    : 'text-[#555570] hover:text-[#8888AA] hover:bg-white/5'
                )}
              >
                {Icon && (
                  <Icon
                    size={18}
                    className={cn(
                      'flex-shrink-0',
                      isActive ? 'text-[#00D68F]' : ''
                    )}
                  />
                )}
                <span className={cn('text-sm font-medium', isActive ? 'font-semibold' : '')}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#00D68F]" />
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
          <div className="w-9 h-9 rounded-full gradient-green flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-bold">S</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-semibold truncate">Scott</p>
            <p className="text-[#555570] text-xs truncate">
              <span className="text-[#FFE156]">✦</span> Premium
            </p>
          </div>
          <Settings size={14} className="text-[#555570] flex-shrink-0" />
        </div>
      </div>
    </aside>
  );
}
