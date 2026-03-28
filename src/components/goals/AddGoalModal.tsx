'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGoals } from '@/context/GoalsContext';
import { Button } from '@/components/ui/Button';
import { X } from 'lucide-react';
import type { Goal } from '@/types';

interface AddGoalModalProps {
  open: boolean;
  onClose: () => void;
}

const COLORS = ['#00D68F', '#9B5DE5', '#00B4D8', '#F72585', '#FFB627', '#FF6B6B', '#4ECDC4', '#54A0FF'];

export function AddGoalModal({ open, onClose }: AddGoalModalProps) {
  const { addGoal } = useGoals();
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('🎯');
  const [targetAmount, setTargetAmount] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [color, setColor] = useState(COLORS[0]);
  const [description, setDescription] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !targetAmount || !targetDate) return;

    const goal: Goal = {
      id: 'g-' + Date.now(),
      name,
      emoji,
      targetAmount: parseFloat(targetAmount),
      currentAmount: 0,
      targetDate,
      color,
      description: description || undefined,
    };

    addGoal(goal);
    setName('');
    setEmoji('🎯');
    setTargetAmount('');
    setTargetDate('');
    setColor(COLORS[0]);
    setDescription('');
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
          <motion.div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            className="relative glass rounded-2xl p-6 w-full max-w-sm"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white text-lg font-bold">New Goal</h2>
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
                  <label className="text-[#8888AA] text-xs mb-1.5 block">Goal Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. New Car"
                    required
                    className="w-full h-11 px-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-[#555570] focus:outline-none focus:border-[#00D68F]/50"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-[#8888AA] text-xs mb-1.5 block">Description (optional)</label>
                <input
                  type="text"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="What's this goal for?"
                  className="w-full h-11 px-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-[#555570] focus:outline-none focus:border-[#00D68F]/50"
                />
              </div>

              {/* Target amount */}
              <div>
                <label className="text-[#8888AA] text-xs mb-1.5 block">Target Amount ($)</label>
                <input
                  type="number"
                  value={targetAmount}
                  onChange={e => setTargetAmount(e.target.value)}
                  placeholder="0.00"
                  required
                  min="1"
                  step="0.01"
                  className="w-full h-11 px-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-[#555570] focus:outline-none focus:border-[#00D68F]/50"
                />
              </div>

              {/* Target date */}
              <div>
                <label className="text-[#8888AA] text-xs mb-1.5 block">Target Date</label>
                <input
                  type="date"
                  value={targetDate}
                  onChange={e => setTargetDate(e.target.value)}
                  required
                  className="w-full h-11 px-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#00D68F]/50 [color-scheme:dark]"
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
                  Create Goal
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
