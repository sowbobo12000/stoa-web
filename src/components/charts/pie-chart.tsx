"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

const COLORS = ["#6C5CE7", "#00F0FF", "#A29BFE", "#FFB224", "#FF3B7A", "#00D2D3"];

const mockAllocation = [
  { name: "Technology", value: 45.2 },
  { name: "Healthcare", value: 22.1 },
  { name: "Consumer", value: 15.4 },
  { name: "Energy", value: 10.3 },
  { name: "Cash", value: 7.0 },
];

interface PieChartComponentProps {
  data?: { name: string; value: number }[];
  height?: number;
}

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const entry = payload[0];

  return (
    <div className="bg-surface backdrop-blur-xl border border-border rounded-xl px-3 py-2" style={{ boxShadow: "var(--glass-inset)" }}>
      <div className="flex items-center gap-2">
        <div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: entry.payload.fill }}
        />
        <span className="text-xs text-text-secondary">{entry.name}</span>
      </div>
      <p className="text-sm font-mono font-semibold text-text-primary mt-0.5">
        {entry.value.toFixed(1)}%
      </p>
    </div>
  );
}

function CustomLabel({ viewBox, total }: { viewBox?: any; total: string }) {
  const { cx, cy } = viewBox || {};
  return (
    <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central">
      <tspan
        x={cx}
        dy="-6"
        className="fill-text-primary font-mono font-bold"
        fontSize="18"
      >
        {total}
      </tspan>
      <tspan
        x={cx}
        dy="18"
        className="fill-text-tertiary"
        fontSize="10"
      >
        Total
      </tspan>
    </text>
  );
}

export function PieChartComponent({
  data = mockAllocation,
  height = 250,
}: PieChartComponentProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0).toFixed(1) + "%";

  return (
    <div className="flex flex-col items-center">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
            stroke="none"
            label={false}
          >
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
            <CustomLabel total={total} />
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Custom legend */}
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-2">
        {data.map((entry, index) => (
          <div key={entry.name} className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-xs text-text-secondary">{entry.name}</span>
            <span className="text-xs font-mono text-text-secondary">
              {entry.value.toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
