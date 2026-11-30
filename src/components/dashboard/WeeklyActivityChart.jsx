"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Dot,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/utils";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 shadow-lg">
      <p className="font-semibold text-xs sm:text-sm text-neutral-900">{label}</p>
      <p className="text-[11px] sm:text-xs text-neutral-500">Learning Hours</p>
      <p className="mt-1 text-sm sm:text-base font-bold text-blue-600">
        {payload[0].value} hrs
      </p>
    </div>
  );
}

function CustomDot({ cx, cy }) {
  return (
    <Dot
      cx={cx}
      cy={cy}
      r={3.5}
      fill="#2563eb"
      stroke="#ffffff"
      strokeWidth={2}
    />
  );
}

export default function WeeklyActivityChart({
  data,
  mode = "full",
}) {
  const isPreview = mode === "preview";

  return (
    <div
      className={cn(
        "w-full min-w-0 select-none",
        isPreview
          ? "h-[180px] sm:h-[200px]"
          : "h-[280px] sm:h-[340px]"
      )}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 10,
            left: isPreview ? -18 : -10,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient
              id="weeklyGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#2563eb"
                stopOpacity={0.16}
              />
              <stop
                offset="100%"
                stopColor="#2563eb"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            vertical={false}
            stroke="#f1f5f9"
          />

          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{
              fill: "#737373",
              fontSize: isPreview ? 10 : 12,
            }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            width={isPreview ? 26 : 32}
            tick={{
              fill: "#737373",
              fontSize: isPreview ? 10 : 12,
            }}
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              stroke: "#2563eb",
              strokeDasharray: "4 4",
            }}
          />

          <Area
            type="monotone"
            dataKey="hours"
            fill="url(#weeklyGradient)"
            stroke="none"
          />

          <Line
            type="monotone"
            dataKey="hours"
            stroke="#2563eb"
            strokeWidth={isPreview ? 2 : 2.5}
            dot={<CustomDot />}
            activeDot={{
              r: isPreview ? 4.5 : 6,
            }}
            animationDuration={800}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
