'use client';

import { useTransactions } from '@/context/TransactionContext';
import { CATEGORIES } from '@/data/categories';
import { cn } from '@/lib/utils';
import { Search, X } from 'lucide-react';

export function TransactionFilters() {
  const { filters, setSearch, setCategoryFilter } = useTransactions();

  return (
    <div className="mb-6 space-y-3">
      {/* Search */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555570]"
        />
        <input
          type="text"
          value={filters.search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search transactions..."
          className="w-full h-11 pl-10 pr-10 glass rounded-xl text-white text-sm placeholder-[#555570] focus:outline-none focus:border-[#00D68F]/50 border border-transparent focus:border-[#00D68F]/50"
        />
        {filters.search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#555570] hover:text-white transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        <button
          onClick={() => setCategoryFilter(null)}
          className={cn(
            'flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border',
            !filters.categoryId
              ? 'gradient-green text-white border-transparent shadow-sm'
              : 'bg-white/5 text-[#8888AA] border-white/10 hover:border-white/20 hover:text-white'
          )}
        >
          All
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setCategoryFilter(filters.categoryId === cat.id ? null : cat.id)}
            className={cn(
              'flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border',
              filters.categoryId === cat.id
                ? 'text-white border-transparent shadow-sm'
                : 'bg-white/5 text-[#8888AA] border-white/10 hover:border-white/20 hover:text-white'
            )}
            style={
              filters.categoryId === cat.id
                ? { backgroundColor: cat.color, borderColor: cat.color }
                : {}
            }
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
