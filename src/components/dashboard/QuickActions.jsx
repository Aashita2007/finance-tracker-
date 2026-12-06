import React, { useState } from 'react';
import { PlusCircle, ArrowUpRight, PieChart, Target, SlidersHorizontal } from 'lucide-react';
import Button from '../common/Button';
import AddExpenseModal from './AddExpenseModal';
import AddIncomeModal from './AddIncomeModal';
import AddBudgetModal from './AddBudgetModal';
import AddGoalModal from './AddGoalModal';
import AdjustTotalModal from './AdjustTotalModal';

const QuickActions = () => {
  const [expenseModalOpen, setExpenseModalOpen] = useState(false);
  const [incomeModalOpen, setIncomeModalOpen] = useState(false);
  const [budgetModalOpen, setBudgetModalOpen] = useState(false);
  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [adjustModalOpen, setAdjustModalOpen] = useState(false);

  return (
    <>
      <div className="fin-card p-5 rounded-2xl border border-[#6C7A89]/30 bg-[#202B36]">
        <div className="mb-3">
          <h3 className="text-base font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Quick Actions
          </h3>
          <p className="text-xs text-[#6C7A89]">Perform instant financial updates</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <Button
            variant="primary"
            icon={PlusCircle}
            onClick={() => setExpenseModalOpen(true)}
            className="w-full justify-center py-3"
          >
            Add Expense
          </Button>

          <Button
            variant="secondary"
            icon={ArrowUpRight}
            onClick={() => setIncomeModalOpen(true)}
            className="w-full justify-center py-3"
          >
            Add Income
          </Button>

          <Button
            variant="outline"
            icon={SlidersHorizontal}
            onClick={() => setAdjustModalOpen(true)}
            className="w-full justify-center py-3"
          >
            Adjust Total
          </Button>

          <Button
            variant="outline"
            icon={PieChart}
            onClick={() => setBudgetModalOpen(true)}
            className="w-full justify-center py-3"
          >
            Create Budget
          </Button>

          <Button
            variant="dark"
            icon={Target}
            onClick={() => setGoalModalOpen(true)}
            className="w-full justify-center py-3 col-span-2 sm:col-span-1"
          >
            Add Goal
          </Button>
        </div>
      </div>

      {/* Modals */}
      <AddExpenseModal isOpen={expenseModalOpen} onClose={() => setExpenseModalOpen(false)} />
      <AddIncomeModal isOpen={incomeModalOpen} onClose={() => setIncomeModalOpen(false)} />
      <AdjustTotalModal isOpen={adjustModalOpen} onClose={() => setAdjustModalOpen(false)} />
      <AddBudgetModal isOpen={budgetModalOpen} onClose={() => setBudgetModalOpen(false)} />
      <AddGoalModal isOpen={goalModalOpen} onClose={() => setGoalModalOpen(false)} />
    </>
  );
};

export default QuickActions;
