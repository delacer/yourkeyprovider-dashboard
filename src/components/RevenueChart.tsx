"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

export function RevenueChart({ data }: { data: any[] }) {
  // 1. Bulletproof formatting
  const formattedData = data
    ?.filter(item => item.date && item.total != null) // Remove empty rows
    .map(item => ({
      ...item,
      // Ensure it's a number, default to 0 if parsing fails
      total: isNaN(Number(item.total)) ? 0 : Number(item.total) 
    })) || [];

  // 2. Prevent crash if no data exists
  if (formattedData.length === 0) {
    return (
      <div className="h-[300px] flex items-center justify-center text-slate-400 italic border rounded-lg bg-slate-50">
        No revenue data available for this period.
      </div>
    );
  }

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={formattedData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
  dataKey="date" 
  fontSize={12} 
  tickLine={false}
  axisLine={false}
  // Change (value) to (value: string) to fix the TS7006 error
  tickFormatter={(value: string) => {
    try {
      return new Date(value).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' });
    } catch (e) {
      return value;
    }
  }}
/>
          <YAxis 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `R${value}`} 
          />
          <Tooltip 
            formatter={(value: any) => [`R ${Number(value).toLocaleString('en-ZA')}`, "Revenue"]}
            contentStyle={{ 
              borderRadius: '8px', 
              border: 'none', 
              boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
            }}
          />
          <Line 
            type="monotone" 
            dataKey="total" 
            stroke="#2563eb" 
            strokeWidth={3} 
            dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }} 
            activeDot={{ r: 6, strokeWidth: 0 }}
            connectNulls // This prevents the line from breaking if a middle value is missing
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}