'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { pageVariants } from '@/lib/animations';
import { PageHeader } from '@/components/layout/PageHeader';
import { GoalGrid } from '@/components/goals/GoalGrid';
import { AddGoalModal } from '@/components/goals/AddGoalModal';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';

export default function GoalsPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <PageHeader
        title="Goals"
        subtitle="Making moves 💪 — keep pushing"
        action={
          <Button variant="primary" onClick={() => setShowModal(true)}>
            <Plus size={16} />
            New Goal
          </Button>
        }
      />

      <GoalGrid />

      {/* Mobile FAB */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-24 right-6 md:hidden w-14 h-14 rounded-full gradient-green flex items-center justify-center shadow-xl shadow-[#00D68F]/30 z-30"
      >
        <Plus size={24} className="text-white" />
      </button>

      <AddGoalModal open={showModal} onClose={() => setShowModal(false)} />
    </motion.div>
  );
}
