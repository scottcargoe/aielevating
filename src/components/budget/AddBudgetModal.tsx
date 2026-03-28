'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBudget } from '@/context/BudgetContext';
import { Button } from '@/components/ui/Button';
import { X } from 'lucide-react';
import type { BudgetCategory } from '@/types';

interface AddBudgetModalProps {
  open: boolean;
  onClose: () => void;
}

const COLORS = ['#FF6B6B', '#4ECDC4', '#9B5DE5', '#F72585', '#00D68F', '#FFB627', '#00B4D8', '#FF9F43'];

export function AddBudgetModal({ open, onClose }: AddBudgetModalProps) {
  const { addCategory } = useBudget();
  const [label, setLabel] = useState('');
  const [emoji, setEmoji] = useState('📦');
  const [limit, setLimit] = useState('');
  const [color, setColor] = useState(COLORS[0]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!label || !limit) return;

    const cat: BudgetCategory = {
      id: label.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
      label,
      emoji,
      limit: parseFloat(limit),
      spent: 0,
      color,
    };

    addCategory(cat);
    setLabel('');
    setEmoji('📦');
    setLimit('');
    setColor(COLORS[0]);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative glass rounded-2xl p-6 w-full max-w-sm"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white text-lg font-bold">Add Budget Category</h2>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X size={14} className="text-[#8888AA]" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Emoji + Name */}
              <div className="flex gap-3">
                <div>
                  <label className="text-[#8888AA] text-xs mb-1.5 block">Icon</label>
                  <input
                    type="text"
                    value={emoji}
                    onChange={e => setEmoji(e.target.value)}
                    maxLength={2}
                    className="w-14 h-11 text-center text-2xl bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#00D68F]/50"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-[#8888AA] text-xs mb-1.5 block">Category Name</label>
                  <input
                    type="text"
                    value={label}
                    onChange={e => setLabel(e.target.value)}
                    placeholder="e.g. Coffee"
                    required
                    className="w-full h-11 px-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-[#555570] focus:outline-none focus:border-[#00D68F]/50"
                  />
                </div>
              </div>

              {/* Limit */}
              <div>
                <label className="text-[#8888AA] text-xs mb-1.5 block">Monthly Limit ($)</label>
                <input
                  type="number"
                  value={limit}
                  onChange={e => setLimit(e.target.value)}
                  placeholder="0.00"
                  required
                  min="1"
                  step="0.01"
                  className="w-full h-11 px-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-[#555570] focus:outline-none focus:border-[#00D68F]/50"
                />
              </div>

              {/* Color */}
              <div>
                <label className="text-[#8888AA] text-xs mb-1.5 block">Color</label>
                <div className="flex gap-2 flex-wrap">
                  {COLORS.map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className="w-7 h-7 rounded-lg transition-all"
                      style={{
                        backgroundColor: c,
                        boxShadow: color === c ? `0 0 0 2px #0A0A0F, 0 0 0 4px ${c}` : 'none',
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button variant="ghost" onClick={onClose} className="flex-1">
                  Cancel
                </Button>
                <Button variant="primary" type="submit" className="flex-1">
                  Save Category
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
