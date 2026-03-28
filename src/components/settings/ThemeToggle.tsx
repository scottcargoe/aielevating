'use client';

import { useTheme } from '@/context/ThemeContext';
import * as Switch from '@radix-ui/react-switch';
import { Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="flex items-center justify-between py-1">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.div
                key="moon"
                initial={{ rotate: -30, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 30, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Moon size={15} className="text-[#00B4D8]" />
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ rotate: 30, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -30, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Sun size={15} className="text-[#FFE156]" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div>
          <p className="text-white text-sm font-medium">Dark Mode</p>
          <p className="text-[#555570] text-xs">{isDark ? 'Dark theme active' : 'Light theme active'}</p>
        </div>
      </div>

      <Switch.Root
        checked={isDark}
        onCheckedChange={toggleTheme}
        className="relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none"
        style={{ backgroundColor: isDark ? '#00D68F' : 'rgba(255,255,255,0.15)' }}
      >
        <Switch.Thumb className="block w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 translate-x-0.5 data-[state=checked]:translate-x-[22px]" />
      </Switch.Root>
    </div>
  );
}
