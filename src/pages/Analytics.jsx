import React, { useState, useMemo } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import IncomeExpenseChart from '../components/dashboard/IncomeExpenseChart';
import ExpenseBreakdownChart from '../components/dashboard/ExpenseBreakdownChart';
import SpendingTrendChart from '../components/dashboard/SpendingTrendChart';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { useFinance } from '../context/FinanceContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatters';

const Analytics = () => {
  const { summary, transactions, expenseCategoryData } = useFinance();
  const { user } = useAuth();
  const currency = user?.currency || '₹';
  const [timePeriod, setTimePeriod] = useState('This Month');

  const timePeriods = ['This Week', 'This Month', 'Last Month', 'Last 3 Months', 'Last 6 Months', 'This Year'];

  const avgDailySpending = Math.round(summary.totalExpenses / 30);

  const highestCategory = expenseCategoryData.length > 0 ? expenseCategoryData[0] : null;

  const savingsRate =
    summary.totalIncome > 0
      ? ((summary.totalSavings / summary.totalIncome) * 100).toFixed(1)
      : '0.0';

  const paymentMethodData = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'Expense');
    if (expenses.length === 0) return [];

    const byMethod = {};
    expenses.forEach((tx) => {
      const method = tx.paymentMethod || 'Other';
      byMethod[method] = (byMethod[method] || 0) + Number(tx.amount || 0);
    });

    const colors = ['#FFFFFF', '#CBD5E1', '#94A3B8', '#6C7A89'];
    return Object.entries(byMethod)
      .map(([name, value], idx) => ({ name, value, color: colors[idx % colors.length] }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const preferredPayment = paymentMethodData.length > 0 ? paymentMethodData[0] : null;
  const preferredPaymentPct =
    preferredPayment && summary.totalExpenses > 0
      ? ((preferredPayment.value / summary.totalExpenses) * 100).toFixed(1)
      : '0.0';

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Financial Analytics & Intelligence
          </h1>
          <p className="text-xs text-[#94A3B8]">Deep dive visualization into cashflow, trends, and payment methods</p>
        </div>

        {/* Time Period Filter Pills */}
        <div className="flex items-center gap-1 p-1 bg-[#202B36] border border-[#6C7A89]/30 rounded-2xl overflow-x-auto text-xs font-semibold">
          {timePeriods.map((period) => (
            <button
              key={period}
              onClick={() => setTimePeriod(period)}
              className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all ${
                timePeriod === period
                  ? 'bg-gradient-to-r from-[#2A3744] to-[#6C7A89]/70 text-[#FFFFFF] border border-[#FFFFFF]/35 font-bold shadow-sm'
                  : 'text-[#94A3B8] hover:text-[#FFFFFF] hover:text-[#FFFFFF]'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Avg Daily Spending</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {formatCurrency(avgDailySpending, currency)} <span className="text-xs font-normal text-[#94A3B8]">/ day</span>
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Highest Category</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {highestCategory ? (
              <>
                {highestCategory.name}{' '}
                <span className="text-xs font-normal text-[#94A3B8]">
                  ({formatCurrency(highestCategory.value, currency)})
                </span>
              </>
            ) : (
              <span className="text-base text-[#94A3B8]">None ({formatCurrency(0, currency)})</span>
            )}
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Savings Rate</span>
          <h3 className="text-2xl font-extrabold text-emerald-300 mt-1">
            {savingsRate}%
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Preferred Payment</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {preferredPayment ? (
              <>
                {preferredPayment.name}{' '}
                <span className="text-xs font-normal text-[#94A3B8]">({preferredPaymentPct}%)</span>
              </>
            ) : (
              <span className="text-base text-[#94A3B8]">None (0%)</span>
            )}
          </h3>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <IncomeExpenseChart />
        </div>
        <div>
          <ExpenseBreakdownChart />
        </div>
      </div>

      {/* Payment Method Analysis & Spending Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <div className="mb-4">
            <h3 className="text-base font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
              Payment Method Analysis
            </h3>
            <p className="text-xs text-[#94A3B8]">Breakdown by transaction channel</p>
          </div>
          <div className="h-64 w-full">
            {paymentMethodData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-[#94A3B8]">
                No expense payment method data recorded yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={paymentMethodData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#161E26', borderColor: 'rgba(108,122,137,0.4)', color: '#FFFFFF', borderRadius: '12px' }}
                  />
                  <Bar dataKey="value" fill="#6C7A89" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <SpendingTrendChart />
      </div>
    </LayoutWrapper>
  );
};

export default Analytics;
