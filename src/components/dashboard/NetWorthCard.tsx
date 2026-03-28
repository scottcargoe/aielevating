'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { GlassCard } from '@/components/ui/GlassCard';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { cn } from '@/lib/utils';
import { NET_WORTH_HISTORY } from '@/data/mockNetWorth';
import { TrendingUp } from 'lucide-react';

const AreaChartComponent = dynamic(() => import('./NetWorthChart'), { ssr: false });

type Range = '1M' | '3M' | '6M' | '1Y';

const rangeSlices: Record<Range, number> = {
  '1M': 1,
  '3M': 3,
  '6M': 6,
  '1Y': 12,
};

export function NetWorthCard() {
  const [range, setRange] = useState<Range>('1Y');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sliced = NET_WORTH_HISTORY.slice(-rangeSlices[range]);
  const currentValue = NET_WORTH_HISTORY[NET_WORTH_HISTORY.length - 1].value;
  const prevValue = NET_WORTH_HISTORY[NET_WORTH_HISTORY.length - 2].value;
  const monthChange = currentValue - prevValue;

  return (
    <GlassCard className="relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#00D68F]/5 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div>
          <p className="text-[#555570] text-xs font-semibold uppercase tracking-widest mb-2">
            Net Worth
          </p>
          <div className="text-5xl font-black text-white leading-none mb-2">
            {mounted ? (
              <AnimatedNumber value={currentValue} prefix="$" decimals={2} duration={1.5} />
            ) : (
              <span>$24,340.00</span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <TrendingUp size={14} className="text-[#00D68F]" />
            <span className="text-sm gradient-text-green font-semibold">
              +${monthChange.toLocaleString()} this month
            </span>
          </div>
        </div>

        {/* Range pills */}
        <div className="flex gap-1.5 bg-white/5 rounded-xl p-1 self-start">
          {(['1M', '3M', '6M', '1Y'] as Range[]).map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200',
                range === r
                  ? 'gradient-green text-white shadow-sm'
                  : 'text-[#555570] hover:text-white'
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-48 -mx-2">
        {mounted && <AreaChartComponent data={sliced} />}
      </div>
    </GlassCard>
  );
}
