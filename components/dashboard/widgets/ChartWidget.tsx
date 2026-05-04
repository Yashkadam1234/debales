// components/dashboard/widgets/ChartWidget.tsx

"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ChartWidget({ widget, value }: any) {
  const data = Array.isArray(value)
    ? value
    : [{ name: "Value", value: value || 0 }];

  return (
    <div className="p-4 border rounded-xl">
      <p className="text-sm mb-2">{widget.label}</p>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}