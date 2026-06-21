"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const COLORS = ["#c39c4b", "#d4ad5c", "#e8c96a", "#7a5c20", "#9c7a30", "#4a3815"];

export default function AnalyticsCharts({
  revenueTimeline,
  topItems,
  categoryBreakdown,
}: {
  revenueTimeline: { date: string; revenue: number }[];
  topItems: { name: string; count: number }[];
  categoryBreakdown: { category: string; revenue: number }[];
}) {
  return (
    <div className="space-y-8">
      <div className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-5">
        <h2 className="text-[#e8d9b5] font-semibold mb-4 text-sm">Revenue Over Time</h2>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={revenueTimeline}>
            <CartesianGrid strokeDasharray="3 3" stroke="#c39c4b1a" />
            <XAxis dataKey="date" stroke="#e8d9b566" fontSize={11} />
            <YAxis stroke="#e8d9b566" fontSize={11} />
            <Tooltip
              contentStyle={{ background: "#0f0a02", border: "1px solid #c39c4b33", fontSize: 12 }}
              labelStyle={{ color: "#c39c4b" }}
            />
            <Line type="monotone" dataKey="revenue" stroke="#c39c4b" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-5">
          <h2 className="text-[#e8d9b5] font-semibold mb-4 text-sm">Top Selling Items</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topItems} layout="vertical" margin={{ left: 24 }}>
              <XAxis type="number" stroke="#e8d9b566" fontSize={11} />
              <YAxis
                type="category"
                dataKey="name"
                stroke="#e8d9b566"
                fontSize={10}
                width={120}
              />
              <Tooltip
                contentStyle={{ background: "#0f0a02", border: "1px solid #c39c4b33", fontSize: 12 }}
              />
              <Bar dataKey="count" fill="#c39c4b" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-5">
          <h2 className="text-[#e8d9b5] font-semibold mb-4 text-sm">Revenue by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryBreakdown}
                dataKey="revenue"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={(entry) => entry.category}
                labelLine={false}
                fontSize={11}
              >
                {categoryBreakdown.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: "#0f0a02", border: "1px solid #c39c4b33", fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
