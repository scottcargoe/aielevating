'use client';

import { useState } from 'react';
import { CURRENCIES } from '@/lib/constants';
import { ChevronDown } from 'lucide-react';

export function CurrencySelector() {
  const [currency, setCurrency] = useState('CAD');

  return (
    <div className="flex items-center justify-between py-1">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
          <span className="text-sm">💱</span>
        </div>
        <div>
          <p className="text-white text-sm font-medium">Currency</p>
          <p className="text-[#555570] text-xs">Display currency for amounts</p>
        </div>
      </div>

      <div className="relative">
        <select
          value={currency}
          onChange={e => setCurrency(e.target.value)}
          className="appearance-none bg-white/10 border border-white/10 rounded-lg px-3 py-1.5 pr-8 text-white text-sm focus:outline-none focus:border-[#00D68F]/50 cursor-pointer"
        >
          {CURRENCIES.map(c => (
            <option key={c} value={c} className="bg-[#12121A]">
              {c}
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-[#555570] pointer-events-none"
        />
      </div>
    </div>
  );
}
