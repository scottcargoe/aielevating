'use client';

import { motion } from 'framer-motion';
import { pageVariants } from '@/lib/animations';
import { PageHeader } from '@/components/layout/PageHeader';
import { TransactionFilters } from '@/components/transactions/TransactionFilters';
import { TransactionList } from '@/components/transactions/TransactionList';

export default function TransactionsPage() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <PageHeader
        title="Transactions"
        subtitle="Your complete spending history"
      />

      <TransactionFilters />
      <TransactionList />
    </motion.div>
  );
}
