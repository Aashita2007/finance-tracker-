import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

const CustomTooltip = ({ active, payload, total }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    const pct = total > 0 ? ((data.value / total) * 100).toFixed(1) : '0.0';
    return (
      <div className="bg-[#161E26] text-[#FFFFFF] p-2.5 rounded-xl shadow-xl text-xs border border-[#6C7A89]/40">
        <p className="font-bold">{data.name}</p>
        <p style={{ color: data.payload.color }} className="font-semibold mt-0.5">
          {formatCurrency(data.value)} ({pct}%)
        </p>
      </div>
    );
  }
  return null;
};

const ExpenseBreakdownChart = () => {
  const { expenseCategoryData } = useFinance();
  const totalExpenseAmount = expenseCategoryData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="fin-card p-5 rounded-2xl border border-[#6C7A89]/30 bg-[#202B36]">
      <div className="mb-2">
        <h3 className="text-base font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
          Expense Breakdown
        </h3>
        <p className="text-xs text-[#6C7A89]">Distribution by category</p>
      </div>

      {expenseCategoryData.length === 0 || totalExpenseAmount <= 0 ? (
        <div className="h-56 flex items-center justify-center text-center text-xs text-[#6C7A89] px-4">
          No expenses recorded yet. Total spending is {formatCurrency(0)}.
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Doughnut Chart */}
          <div className="h-56 w-56 relative shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseCategoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {expenseCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip total={totalExpenseAmount} />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-[11px] font-bold text-[#6C7A89] uppercase">Total</span>
              <span className="text-sm font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
                {formatCurrency(totalExpenseAmount)}
              </span>
            </div>
          </div>

          {/* Legend Grid */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 w-full text-xs">
            {expenseCategoryData.map((item, index) => {
              const percent = totalExpenseAmount > 0 ? ((item.value / totalExpenseAmount) * 100).toFixed(1) : '0.0';
              return (
                <div key={index} className="flex items-center justify-between p-1.5 rounded-lg hover:bg-[#18212A] transition-colors">
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-[#FFFFFF] font-medium truncate">{item.name}</span>
                  </div>
                  <span className="text-[#6C7A89] font-semibold shrink-0 ml-1">{percent}%</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseBreakdownChart;
