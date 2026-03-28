'use client';

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '@/lib/utils';

interface DonutData {
  name: string;
  value: number;
  color: string;
  emoji: string;
}

interface DonutChartProps {
  data: DonutData[];
  total: number;
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: { payload: DonutData; value: number }[] }) {
  if (active && payload && payload.length) {
    const { payload: item } = payload[0];
    return (
      <div className="glass rounded-xl px-3 py-2 text-sm">
        <p className="text-white font-bold">{item.emoji} {item.name}</p>
        <p className="text-[#8888AA]">{formatCurrency(item.value)}</p>
      </div>
    );
  }
  return null;
}

export default function DonutChart({ data, total }: DonutChartProps) {
  return (
    <div className="relative w-full" style={{ height: 176 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <p className="text-[#555570] text-xs font-medium">Spent</p>
        <p className="text-white font-black text-lg leading-tight">{formatCurrency(total)}</p>
      </div>
    </div>
  );
}
