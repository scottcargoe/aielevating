'use client';

import { motion } from 'framer-motion';
import { pageVariants, containerVariants, cardVariants } from '@/lib/animations';
import { NetWorthCard } from '@/components/dashboard/NetWorthCard';
import { BalanceSummary } from '@/components/dashboard/BalanceSummary';
import { QuickStats } from '@/components/dashboard/QuickStats';
import { SpendingDonut } from '@/components/dashboard/SpendingDonut';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';

export default function DashboardPage() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white tracking-tight">
          Good morning 👋
        </h1>
        <p className="text-[#8888AA] text-sm mt-1">Here&apos;s your financial vibe check</p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        {/* Row 1: Net Worth (full width) */}
        <motion.div variants={cardVariants}>
          <NetWorthCard />
        </motion.div>

        {/* Row 2: Balance + Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div variants={cardVariants} className="md:col-span-2">
            <BalanceSummary />
          </motion.div>
          <motion.div variants={cardVariants}>
            <QuickStats />
          </motion.div>
        </div>

        {/* Row 3: Donut + Recent Transactions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div variants={cardVariants}>
            <SpendingDonut />
          </motion.div>
          <motion.div variants={cardVariants}>
            <RecentTransactions />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
