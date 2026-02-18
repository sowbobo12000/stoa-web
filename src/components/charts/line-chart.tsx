"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";

const mockData = [
  { date: "Jan", value: 72100 },
  { date: "Feb", value: 74200 },
  { date: "Mar", value: 71800 },
  { date: "Apr", value: 76500 },
  { date: "May", value: 78200 },
  { date: "Jun", value: 77100 },
  { date: "Jul", value: 79800 },
  { date: "Aug", value: 82400 },
  { date: "Sep", value: 80100 },
  { date: "Oct", value: 83700 },
  { date: "Nov", value: 85200 },
  { date: "Dec", value: 87543 },
];

interface LineChartComponentProps {
  data?: { date: string; value: number }[];
  height?: number;
  color?: string;
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-surface backdrop-blur-xl border border-border rounded-xl px-3 py-2" style={{ boxShadow: "var(--glass-inset)" }}>
      <p className="text-[10px] text-text-tertiary font-mono mb-0.5">{label}</p>
      <p className="text-sm font-mono font-semibold text-text-primary">
        ${payload[0].value.toLocaleString()}
      </p>
    </div>
  );
}

export function LineChartComponent({
  data = mockData,
  height = 200,
  color = "#6C5CE7",
}: LineChartComponentProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="lineGradientFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.2} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgba(255,255,255,0.04)"
          vertical={false}
        />
        <XAxis
          dataKey="date"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "JetBrains Mono, monospace" }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "JetBrains Mono, monospace" }}
          tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          fill="url(#lineGradientFill)"
          dot={false}
          activeDot={{
            r: 4,
            fill: color,
            stroke: "rgba(108,92,231,0.3)",
            strokeWidth: 6,
          }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
