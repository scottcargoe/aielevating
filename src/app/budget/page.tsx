'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { pageVariants } from '@/lib/animations';
import { PageHeader } from '@/components/layout/PageHeader';
import { BudgetOverview } from '@/components/budget/BudgetOverview';
import { BudgetCategoryList } from '@/components/budget/BudgetCategoryList';
import { AddBudgetModal } from '@/components/budget/AddBudgetModal';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';

export default function BudgetPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <PageHeader
        title="Budget"
        subtitle="March 2026 — stay on track 🎯"
        action={
          <Button variant="primary" onClick={() => setShowModal(true)}>
            <Plus size={16} />
            Add Category
          </Button>
        }
      />

      <BudgetOverview />
      <BudgetCategoryList />

      {/* FAB (mobile) */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-24 right-6 md:hidden w-14 h-14 rounded-full gradient-green flex items-center justify-center shadow-xl shadow-[#00D68F]/30 z-30"
      >
        <Plus size={24} className="text-white" />
      </button>

      <AddBudgetModal open={showModal} onClose={() => setShowModal(false)} />
    </motion.div>
  );
}
