import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#161E26] text-[#FFFFFF] p-3 rounded-xl shadow-xl text-xs border border-[#6C7A89]/40">
        <p className="font-bold text-sm mb-1">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center justify-between gap-4 py-0.5">
            <span style={{ color: entry.color }} className="font-medium">{entry.name}:</span>
            <span className="font-bold">{formatCurrency(entry.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const IncomeExpenseChart = () => {
  const { chartMonthlyData } = useFinance();

  const textColor = '#94A3B8';
  const gridColor = 'rgba(108, 122, 137, 0.25)';

  return (
    <div className="fin-card p-5 rounded-2xl border border-[#6C7A89]/30 bg-[#202B36]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Income vs Expenses
          </h3>
          <p className="text-xs text-[#6C7A89]">Monthly cashflow comparison</p>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="flex items-center gap-1 text-[#FFFFFF]">
            <span className="w-3 h-3 rounded-sm bg-[#FFFFFF]" /> Income
          </span>
          <span className="flex items-center gap-1 text-[#CBD5E1]">
            <span className="w-3 h-3 rounded-sm bg-[#6C7A89]" /> Expenses
          </span>
          <span className="flex items-center gap-1 text-[#9FB0C2]">
            <span className="w-3 h-3 rounded-sm bg-[#9FB0C2]" /> Savings
          </span>
        </div>
      </div>

      <div className="h-72 w-full">
        {chartMonthlyData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-center text-xs text-[#6C7A89] px-4">
            No monthly transactions yet. Add income or expenses to see your cashflow chart.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartMonthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: textColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income" name="Income" fill="#FFFFFF" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="#6C7A89" radius={[4, 4, 0, 0]} />
              <Bar dataKey="savings" name="Savings" fill="#9FB0C2" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default IncomeExpenseChart;
