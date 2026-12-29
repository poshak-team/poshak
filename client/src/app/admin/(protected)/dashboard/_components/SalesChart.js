"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { month: "Jan", sales: 12000 },
  { month: "Feb", sales: 16000 },
  { month: "Mar", sales: 32000 },
  { month: "Apr", sales: 46000 },
  { month: "May", sales: 52000 },
  { month: "June", sales: 30000 },
  { month: "July", sales: 14000 },
  { month: "Aug", sales: 22000 },
  { month: "Sep", sales: 30000 },
  { month: "Oct", sales: 52000 },
  { month: "Nov", sales: 68000 },
  { month: "Dec", sales: 85000 },
];

export default function SalesChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5a3a1f" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#5a3a1f" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#E5E5E5" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#6b6b6b" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            ticks={[0, 25000, 50000, 75000, 100000]}
            tickFormatter={(v) => (v === 0 ? "0" : `${v / 1000}k`)}
            tick={{ fontSize: 11, fill: "#6b6b6b" }}
          />
          <Area
            type="linear"
            dataKey="sales"
            stroke="#5a3a1f"
            strokeWidth={1}
            fill="url(#salesFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}