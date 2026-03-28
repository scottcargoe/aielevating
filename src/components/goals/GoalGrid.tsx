'use client';

import { motion } from 'framer-motion';
import { useGoals } from '@/context/GoalsContext';
import { GoalCard } from './GoalCard';
import { containerVariants } from '@/lib/animations';

export function GoalGrid() {
  const { goals } = useGoals();

  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      animate="animate"
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {goals.map(goal => (
        <GoalCard key={goal.id} goal={goal} />
      ))}
    </motion.div>
  );
}
