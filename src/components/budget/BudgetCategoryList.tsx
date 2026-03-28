'use client';

import { motion } from 'framer-motion';
import { useBudget } from '@/context/BudgetContext';
import { BudgetCategoryCard } from './BudgetCategoryCard';
import { containerVariants } from '@/lib/animations';

export function BudgetCategoryList() {
  const { categories } = useBudget();

  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      animate="animate"
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {categories.map(cat => (
        <BudgetCategoryCard key={cat.id} category={cat} />
      ))}
    </motion.div>
  );
}
