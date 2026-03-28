'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import type { NetWorthDataPoint } from '@/data/mockNetWorth';

interface NetWorthChartProps {
  data: NetWorthDataPoint[];
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-xl px-3 py-2 text-sm">
        <p className="text-[#8888AA] text-xs mb-0.5">{label}</p>
        <p className="text-white font-bold">${payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
}

export default function NetWorthChart({ data }: NetWorthChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
        <defs>
          <linearGradient id="netWorthGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00D68F" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#00D68F" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
        <XAxis
          dataKey="month"
          tick={{ fill: '#555570', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis hide domain={['dataMin - 1000', 'dataMax + 1000']} />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="value"
          stroke="#00D68F"
          strokeWidth={2.5}
          fill="url(#netWorthGradient)"
          dot={false}
          activeDot={{ r: 5, fill: '#00D68F', stroke: '#0A0A0F', strokeWidth: 2 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
