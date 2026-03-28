'use client';

import { motion } from 'framer-motion';
import { pageVariants, cardVariants, containerVariants } from '@/lib/animations';
import { PageHeader } from '@/components/layout/PageHeader';
import { ProfileCard } from '@/components/settings/ProfileCard';
import { ThemeToggle } from '@/components/settings/ThemeToggle';
import { CurrencySelector } from '@/components/settings/CurrencySelector';
import { GlassCard } from '@/components/ui/GlassCard';

export default function SettingsPage() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <PageHeader title="Settings" subtitle="Manage your Kash account" />

      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="space-y-4 max-w-2xl"
      >
        {/* Profile */}
        <motion.div variants={cardVariants}>
          <ProfileCard />
        </motion.div>

        {/* Preferences */}
        <motion.div variants={cardVariants}>
          <GlassCard>
            <p className="text-[#555570] text-xs font-semibold uppercase tracking-widest mb-5">
              Preferences
            </p>
            <div className="space-y-4 divide-y divide-white/5">
              <ThemeToggle />
              <div className="pt-4">
                <CurrencySelector />
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Notifications stub */}
        <motion.div variants={cardVariants}>
          <GlassCard>
            <p className="text-[#555570] text-xs font-semibold uppercase tracking-widest mb-5">
              Notifications
            </p>
            <div className="space-y-3">
              {[
                { label: 'Budget alerts', sub: 'When you exceed 80% of a budget', enabled: true },
                { label: 'Weekly summary', sub: 'Sunday digest of spending', enabled: true },
                { label: 'Goal milestones', sub: 'When you hit 25%, 50%, 75%', enabled: false },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between py-1">
                  <div>
                    <p className="text-white text-sm font-medium">{item.label}</p>
                    <p className="text-[#555570] text-xs">{item.sub}</p>
                  </div>
                  <div
                    className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${item.enabled ? 'bg-[#00D68F]' : 'bg-white/10'}`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${item.enabled ? 'translate-x-5' : ''}`} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* About */}
        <motion.div variants={cardVariants}>
          <GlassCard>
            <p className="text-[#555570] text-xs font-semibold uppercase tracking-widest mb-5">
              About
            </p>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[#8888AA] text-sm">Version</span>
                <span className="text-white text-sm font-semibold">1.0.0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#8888AA] text-sm">Build</span>
                <span className="text-[#555570] text-sm font-mono">kash-20260328</span>
              </div>
            </div>
            <p className="text-center text-[#555570] text-sm mt-6">
              Made with ❤️ for your wallet
            </p>
          </GlassCard>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
