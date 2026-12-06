import React, { useState } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Button from '../components/common/Button';
import ProgressBar from '../components/common/ProgressBar';
import Badge from '../components/common/Badge';
import ConfirmDialog from '../components/common/ConfirmDialog';
import AddBudgetModal from '../components/dashboard/AddBudgetModal';
import { PlusCircle, AlertTriangle, CheckCircle, PieChart, Trash2 } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/formatters';
import { calculateBudgetStatus } from '../utils/helpers';

const Budgets = () => {
  const { budgets, deleteBudget } = useFinance();
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const totalAllocated = budgets.reduce((acc, curr) => acc + curr.allocated, 0);
  const totalSpent = budgets.reduce((acc, curr) => acc + curr.spent, 0);
  const totalRemaining = Math.max(0, totalAllocated - totalSpent);

  const overallPercent = totalAllocated > 0 ? Math.round((totalSpent / totalAllocated) * 100) : 0;

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Monthly Budget Management
          </h1>
          <p className="text-xs text-[#94A3B8]">Set spending limits and prevent overspending</p>
        </div>
        <Button variant="primary" icon={PlusCircle} onClick={() => setModalOpen(true)}>
          Create Budget
        </Button>
      </div>

      {/* Summary Header Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Budget</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {formatCurrency(totalAllocated)}
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Used</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {formatCurrency(totalSpent)} ({overallPercent}%)
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Remaining Budget</span>
          <h3 className="text-2xl font-extrabold text-emerald-300 mt-1">
            {formatCurrency(totalRemaining)}
          </h3>
        </div>
      </div>

      {/* Warning Alert Banner if near limit */}
      {overallPercent >= 80 && (
        <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center gap-3 text-xs font-semibold text-amber-800 dark:text-amber-300">
          <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600" />
          <span>
            Notice: You have utilized <strong>{overallPercent}%</strong> of your total monthly budget allowance. Review high spending categories below.
          </span>
        </div>
      )}

      {/* Category Budget Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map((b) => {
          const { percent, status } = calculateBudgetStatus(b.spent, b.allocated);
          const remaining = Math.max(0, b.allocated - b.spent);

          let barColor = 'bg-[#6C7A89]';
          let statusBadge = <Badge variant="sage">On Track</Badge>;

          if (status === 'exceeded') {
            barColor = 'bg-rose-500';
            statusBadge = <Badge variant="danger">Limit Reached (100%)</Badge>;
          } else if (status === 'warning') {
            barColor = 'bg-amber-500';
            statusBadge = <Badge variant="warning">Near Limit ({percent}%)</Badge>;
          }

          return (
            <div
              key={b.id}
              className="fin-card fin-card-hover p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-[#202B36] text-[#FFFFFF] border border-[#6C7A89]/45 text-[#CBD5E1]">
                      <PieChart className="w-4 h-4" />
                    </div>
                    <h4 className="text-base font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">{b.category}</h4>
                  </div>
                  <button
                    onClick={() => setDeleteId(b.id)}
                    className="p-1 text-rose-500 hover:bg-rose-500/10 rounded-lg"
                    title="Delete budget"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-baseline justify-between text-sm mb-2">
                  <span className="font-extrabold text-[#FFFFFF]">
                    {formatCurrency(b.spent)} <span className="text-xs text-[#94A3B8] font-medium">/ {formatCurrency(b.allocated)}</span>
                  </span>
                  <span className="text-xs font-bold text-[#94A3B8]">
                    {percent}%
                  </span>
                </div>

                <ProgressBar progress={percent} color={barColor} height="h-3" />
              </div>

              <div className="mt-4 pt-3 border-t border-[#6C7A89]/30 flex items-center justify-between text-xs">
                <span className="text-[#94A3B8]">
                  Remaining: <strong className="text-[#FFFFFF]">{formatCurrency(remaining)}</strong>
                </span>
                {statusBadge}
              </div>
            </div>
          );
        })}
      </div>

      <AddBudgetModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteBudget(deleteId)}
        title="Delete Budget Category"
        message="Are you sure you want to remove this budget allocation?"
      />
    </LayoutWrapper>
  );
};

export default Budgets;
