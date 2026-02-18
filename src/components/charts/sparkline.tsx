"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface SparklineProps {
  data?: number[];
  width?: number;
  height?: number;
  positive?: boolean;
  className?: string;
}

export function Sparkline({
  data,
  width = 80,
  height = 24,
  positive = true,
  className,
}: SparklineProps) {
  const sparkData = useMemo(
    () => data || generateMockData(positive),
    [data, positive]
  );

  const min = Math.min(...sparkData);
  const max = Math.max(...sparkData);
  const range = max - min || 1;

  const strokeColor = positive ? "#00F0FF" : "#FF3B7A";
  const gradientId = positive ? "sparkGradientCyan" : "sparkGradientRose";

  // Build smooth quadratic bezier path
  const points = sparkData.map((value, index) => ({
    x: (index / (sparkData.length - 1)) * width,
    y: height - ((value - min) / range) * (height - 2) - 1,
  }));

  let pathD = `M ${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cpx = (prev.x + curr.x) / 2;
    pathD += ` Q ${cpx},${prev.y} ${cpx},${(prev.y + curr.y) / 2}`;
    if (i === points.length - 1) {
      pathD += ` Q ${cpx},${curr.y} ${curr.x},${curr.y}`;
    }
  }

  // Area path (same line, then close along bottom)
  const areaD =
    pathD +
    ` L ${points[points.length - 1].x},${height} L ${points[0].x},${height} Z`;

  return (
    <svg
      width={width}
      height={height}
      className={cn("overflow-visible", className)}
      viewBox={`0 0 ${width} ${height}`}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity={0.1} />
          <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
        </linearGradient>
        <linearGradient
          id={`${gradientId}Stroke`}
          x1="0"
          y1="0"
          x2="1"
          y2="0"
        >
          <stop offset="0%" stopColor={strokeColor} stopOpacity={0.4} />
          <stop offset="50%" stopColor={strokeColor} stopOpacity={1} />
          <stop offset="100%" stopColor={strokeColor} stopOpacity={0.6} />
        </linearGradient>
      </defs>

      {/* Gradient fill area */}
      <path d={areaD} fill={`url(#${gradientId})`} />

      {/* Gradient stroke line */}
      <path
        d={pathD}
        fill="none"
        stroke={`url(#${gradientId}Stroke)`}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function generateMockData(positive: boolean): number[] {
  const points = 20;
  const data: number[] = [];
  let value = 100;

  for (let i = 0; i < points; i++) {
    const trend = positive ? 0.3 : -0.3;
    value += (Math.random() - 0.5 + trend) * 5;
    data.push(value);
  }

  return data;
}
