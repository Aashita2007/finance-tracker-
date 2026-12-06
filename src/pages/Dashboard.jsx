import React, { useState } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import SummaryCard from '../components/dashboard/SummaryCard';
import IncomeExpenseChart from '../components/dashboard/IncomeExpenseChart';
import ExpenseBreakdownChart from '../components/dashboard/ExpenseBreakdownChart';
import SpendingTrendChart from '../components/dashboard/SpendingTrendChart';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import QuickActions from '../components/dashboard/QuickActions';
import AdjustTotalModal from '../components/dashboard/AdjustTotalModal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Button from '../components/common/Button';
import { Wallet, TrendingUp, TrendingDown, PiggyBank, SlidersHorizontal, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useFinance } from '../context/FinanceContext';

const Dashboard = () => {
  const { user } = useAuth();
  const { summary, eraseAllData } = useFinance();

  const [adjustTarget, setAdjustTarget] = useState(null);
  const [confirmEraseOpen, setConfirmEraseOpen] = useState(false);

  return (
    <LayoutWrapper>
      {/* Header Greeting + Data / Balance Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Good Morning, {user.name} 👋
          </h1>
          <p className="text-xs md:text-sm text-[#6C7A89] font-medium mt-0.5">
            Here's your financial overview for this month.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            icon={SlidersHorizontal}
            onClick={() => setAdjustTarget('balance')}
          >
            Adjust / Add Total
          </Button>
          <Button
            variant="danger"
            size="sm"
            icon={Trash2}
            onClick={() => setConfirmEraseOpen(true)}
          >
            Erase All Data
          </Button>
        </div>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard
          title="Total Balance"
          amount={summary.totalBalance}
          percentChange={summary.balanceChangePercent}
          icon={Wallet}
          colorScheme="sage"
          currency={user.currency}
          onEdit={() => setAdjustTarget('balance')}
        />
        <SummaryCard
          title="Total Income"
          amount={summary.totalIncome}
          percentChange={summary.incomeChangePercent}
          icon={TrendingUp}
          colorScheme="blue"
          currency={user.currency}
          onEdit={() => setAdjustTarget('income')}
        />
        <SummaryCard
          title="Total Expenses"
          amount={summary.totalExpenses}
          percentChange={summary.expenseChangePercent}
          icon={TrendingDown}
          colorScheme="charcoal"
          currency={user.currency}
          onEdit={() => setAdjustTarget('expense')}
        />
        <SummaryCard
          title="Total Savings"
          amount={summary.totalSavings}
          percentChange={summary.savingsChangePercent}
          icon={PiggyBank}
          colorScheme="muted"
          currency={user.currency}
          onEdit={() => setAdjustTarget('balance')}
        />
      </div>

      {/* Quick Actions Floating Component */}
      <QuickActions />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <IncomeExpenseChart />
        </div>
        <div>
          <ExpenseBreakdownChart />
        </div>
      </div>

      {/* Spending Trend & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentTransactions />
        </div>
        <div>
          <SpendingTrendChart />
        </div>
      </div>

      <AdjustTotalModal
        isOpen={!!adjustTarget}
        initialTarget={adjustTarget || 'balance'}
        onClose={() => setAdjustTarget(null)}
      />

      <ConfirmDialog
        isOpen={confirmEraseOpen}
        onClose={() => setConfirmEraseOpen(false)}
        onConfirm={eraseAllData}
        title="Erase All Financial Data"
        message="This will permanently erase all your old transactions, budgets, goals, loans, subscriptions, and split bills and reset your balance to 0. Are you sure?"
        confirmText="Erase All Data"
      />
    </LayoutWrapper>
  );
};

export default Dashboard;
