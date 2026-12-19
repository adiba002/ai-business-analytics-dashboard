"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from "recharts";
import { monthlyData, formatCurrency } from "@/lib/data";

export function RevenueChart() {
  return <div className="chart-wrap">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={monthlyData} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
        <defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#635bff" stopOpacity={0.2} /><stop offset="95%" stopColor="#635bff" stopOpacity={0} /></linearGradient></defs>
        <CartesianGrid stroke="#edf0f5" strokeDasharray="4 4" vertical={false} />
        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#8992a5", fontSize: 11 }} dy={10} />
        <YAxis axisLine={false} tickLine={false} tick={{ fill: "#8992a5", fontSize: 11 }} tickFormatter={(v) => `₹${v / 1000}k`} width={43} />
        <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ border: "1px solid #edf0f5", borderRadius: 12, boxShadow: "0 8px 24px #1c254010" }} />
        <Area type="monotone" dataKey="revenue" stroke="#635bff" strokeWidth={2.5} fill="url(#revenueFill)" activeDot={{ r: 5, fill: "#635bff", stroke: "#fff", strokeWidth: 2 }} />
      </AreaChart>
    </ResponsiveContainer>
  </div>;
}

export function OrdersChart() {
  return <div className="chart-wrap compact-chart">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={monthlyData.slice(5)} margin={{ top: 8, right: 5, left: -18, bottom: 0 }}>
        <CartesianGrid stroke="#edf0f5" strokeDasharray="4 4" vertical={false} />
        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#8992a5", fontSize: 11 }} />
        <YAxis axisLine={false} tickLine={false} tick={{ fill: "#8992a5", fontSize: 10 }} />
        <Tooltip contentStyle={{ border: "1px solid #edf0f5", borderRadius: 12 }} />
        <Bar dataKey="orders" fill="#8c85ff" radius={[5, 5, 0, 0]} maxBarSize={27} />
      </BarChart>
    </ResponsiveContainer>
  </div>;
}
