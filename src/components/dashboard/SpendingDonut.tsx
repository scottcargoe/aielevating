'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { GlassCard } from '@/components/ui/GlassCard';
import { useTransactions } from '@/context/TransactionContext';
import { getCategoryById } from '@/data/categories';

const DonutChart = dynamic(() => import('./DonutChart'), { ssr: false });

export function SpendingDonut() {
  const { spendingByCategory } = useTransactions();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const data = spendingByCategory
    .filter(s => s.categoryId !== 'income')
    .map(s => {
      const cat = getCategoryById(s.categoryId);
      return {
        name: cat.label,
        value: s.total,
        color: cat.color,
        emoji: cat.emoji,
      };
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <GlassCard className="h-full">
      <p className="text-[#555570] text-xs font-semibold uppercase tracking-widest mb-4">
        Spending by Category
      </p>

      <div className="flex flex-col items-center">
        {mounted ? (
          <DonutChart data={data} total={total} />
        ) : (
          <div className="h-44 flex items-center justify-center">
            <p className="text-[#555570] text-sm">Loading...</p>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4">
        {data.map(item => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-[#8888AA] text-xs truncate">{item.name}</span>
            <span className="text-white text-xs font-semibold ml-auto">
              {Math.round((item.value / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
