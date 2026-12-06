import React, { useState } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import ProgressBar from '../components/common/ProgressBar';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import AddGoalModal from '../components/dashboard/AddGoalModal';
import { PlusCircle, Target, Laptop, ShieldCheck, Plane, Plus, Trash2, Calendar } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate } from '../utils/formatters';
import { calculateGoalProgress } from '../utils/helpers';

const Goals = () => {
  const { goals, contributeGoal, deleteGoal } = useFinance();

  const [addGoalOpen, setAddGoalOpen] = useState(false);
  const [contributeGoalId, setContributeGoalId] = useState(null);
  const [contributeAmount, setContributeAmount] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const totalTarget = goals.reduce((sum, item) => sum + item.targetAmount, 0);
  const totalSaved = goals.reduce((sum, item) => sum + item.savedAmount, 0);
  const totalRemaining = Math.max(0, totalTarget - totalSaved);

  const handleContributeSubmit = (e) => {
    e.preventDefault();
    if (!contributeAmount || Number(contributeAmount) <= 0) return;
    contributeGoal(contributeGoalId, Number(contributeAmount));
    setContributeGoalId(null);
    setContributeAmount('');
  };

  const getIcon = (name) => {
    if (name === 'Laptop') return Laptop;
    if (name === 'ShieldCheck') return ShieldCheck;
    if (name === 'Plane') return Plane;
    return Target;
  };

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            My Savings Goals
          </h1>
          <p className="text-xs text-[#94A3B8]">Set financial targets and track contribution progress</p>
        </div>
        <Button variant="primary" icon={PlusCircle} onClick={() => setAddGoalOpen(true)}>
          Add Goal
        </Button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Saved Across Goals</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {formatCurrency(totalSaved)}
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Target Milestone</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {formatCurrency(totalTarget)}
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Remaining</span>
          <h3 className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">
            {formatCurrency(totalRemaining)}
          </h3>
        </div>
      </div>

      {/* Goal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((item) => {
          const Icon = getIcon(item.iconName);
          const progress = calculateGoalProgress(item.savedAmount, item.targetAmount);
          const remaining = Math.max(0, item.targetAmount - item.savedAmount);

          return (
            <div
              key={item.id}
              className="fin-card fin-card-hover p-6 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-[#202B36] text-[#FFFFFF] border border-[#6C7A89]/45 text-[#CBD5E1]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">{item.title}</h3>
                      <span className="text-[11px] text-[#94A3B8] flex items-center gap-1 mt-0.5">
                        <Calendar className="w-3 h-3" /> Target: {formatDate(item.targetDate)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setDeleteId(item.id)}
                    className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-lg"
                    title="Delete goal"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#94A3B8]">Saved Progress</span>
                    <span className="font-extrabold text-[#FFFFFF]">{progress}%</span>
                  </div>
                  <ProgressBar progress={progress} color="bg-[#6C7A89]" height="h-3" />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs p-3 rounded-xl bg-[#18212A] border border-[#6C7A89]/30">
                  <div>
                    <span className="text-[#94A3B8] text-[10px] block">Saved</span>
                    <span className="font-extrabold text-emerald-300 text-sm">
                      {formatCurrency(item.savedAmount)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#94A3B8] text-[10px] block">Target</span>
                    <span className="font-extrabold text-[#FFFFFF] text-sm">
                      {formatCurrency(item.targetAmount)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#6C7A89]/30 flex items-center justify-between gap-3">
                <span className="text-xs text-[#94A3B8]">
                  Remaining: <strong className="text-[#FFFFFF]">{formatCurrency(remaining)}</strong>
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  icon={Plus}
                  onClick={() => setContributeGoalId(item.id)}
                >
                  Add Money
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <AddGoalModal isOpen={addGoalOpen} onClose={() => setAddGoalOpen(false)} />

      {/* Add Money Modal */}
      <Modal
        isOpen={!!contributeGoalId}
        onClose={() => setContributeGoalId(null)}
        title="Contribute to Savings Goal"
        maxWidth="max-w-sm"
      >
        <form onSubmit={handleContributeSubmit} className="flex flex-col gap-4">
          <Input
            label="Contribution Amount (₹)"
            type="number"
            value={contributeAmount}
            onChange={(e) => setContributeAmount(e.target.value)}
            placeholder="e.g. 5000"
            required
          />
          <div className="flex justify-end gap-3 mt-2">
            <Button variant="outline" onClick={() => setContributeGoalId(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Confirm Deposit
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteGoal(deleteId)}
        title="Delete Savings Goal"
        message="Are you sure you want to delete this savings goal target?"
      />
    </LayoutWrapper>
  );
};

export default Goals;
