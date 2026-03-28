'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';

export function ProfileCard() {
  return (
    <GlassCard className="flex items-center gap-5 mb-6">
      {/* Avatar */}
      <div className="w-16 h-16 rounded-2xl gradient-green flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#00D68F]/20">
        <span className="text-white text-xl font-black">SC</span>
      </div>

      {/* Info */}
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <h2 className="text-white text-lg font-bold">Scott Cargoe</h2>
          <Badge variant="warning">✦ Premium</Badge>
        </div>
        <p className="text-[#555570] text-sm">scott@kash.app</p>
        <p className="text-[#555570] text-xs mt-1">Member since Jan 2024</p>
      </div>
    </GlassCard>
  );
}
