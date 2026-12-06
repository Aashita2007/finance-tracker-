import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#161E26] text-[#FFFFFF] p-2.5 rounded-xl shadow-xl text-xs border border-[#6C7A89]/40">
        <p className="font-bold">{label}</p>
        <p className="font-semibold text-[#94A3B8] mt-0.5">
          Spending: {formatCurrency(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

const SpendingTrendChart = () => {
  const [filter, setFilter] = useState('weekly');
  const { spendingTrendData } = useFinance();

  const data = spendingTrendData[filter] || [];
  const textColor = '#94A3B8';
  const gridColor = 'rgba(108, 122, 137, 0.25)';

  return (
    <div className="fin-card p-5 rounded-2xl border border-[#6C7A89]/30 bg-[#202B36]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Spending Trend
          </h3>
          <p className="text-xs text-[#6C7A89]">Tracking expenditure velocity</p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 p-1 bg-[#161E26] border border-[#6C7A89]/35 rounded-xl text-xs font-semibold">
          {['weekly', 'monthly', 'yearly'].map((period) => (
            <button
              key={period}
              onClick={() => setFilter(period)}
              className={`px-3 py-1 rounded-lg capitalize transition-all cursor-pointer ${
                filter === period
                  ? 'bg-gradient-to-r from-[#2A3744] to-[#6C7A89]/70 text-[#FFFFFF] border border-[#FFFFFF]/30 font-bold shadow-sm'
                  : 'text-[#6C7A89] hover:text-[#FFFFFF]'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64 w-full">
        {data.length === 0 ? (
          <div className="h-full flex items-center justify-center text-center text-xs text-[#6C7A89] px-4">
            No spending activity yet. Add an expense to track trends.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="spendingGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFFFFF" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#6C7A89" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="day" tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: textColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val}`} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="#FFFFFF"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#spendingGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default SpendingTrendChart;
