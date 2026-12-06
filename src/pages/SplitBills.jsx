import React, { useState } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import ConfirmDialog from '../components/common/ConfirmDialog';
import AddSplitGroupModal from '../components/split/AddSplitGroupModal';
import AddSplitExpenseModal from '../components/split/AddSplitExpenseModal';
import {
  Users,
  PlusCircle,
  Receipt,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Trash2,
  DollarSign,
  UserCheck,
  Calendar,
  Sparkles
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate } from '../utils/formatters';

const SplitBills = () => {
  const { splitGroups, splitExpenses, settleMemberExpense, deleteSplitGroup, deleteSplitExpense } = useFinance();

  const [selectedGroupId, setSelectedGroupId] = useState(() => {
    return splitGroups.length > 0 ? splitGroups[0].id : null;
  });

  const [addGroupOpen, setAddGroupOpen] = useState(false);
  const [addExpenseOpen, setAddExpenseOpen] = useState(false);
  const [deleteGroupId, setDeleteGroupId] = useState(null);
  const [deleteExpenseId, setDeleteExpenseId] = useState(null);

  const activeGroup = splitGroups.find(g => g.id === selectedGroupId) || splitGroups[0];
  const groupExpenses = splitExpenses.filter(e => e.groupId === (activeGroup ? activeGroup.id : ''));

  // Calculate totals
  let youAreOwedTotal = 0;
  let youOweTotal = 0;

  splitExpenses.forEach(exp => {
    const totalMembers = exp.members.length;
    if (totalMembers <= 0) return;
    const perPersonShare = exp.totalAmount / totalMembers;

    if (exp.paidBy === 'Aashita (You)') {
      // You paid! Others owe you their share unless settled
      exp.members.forEach(member => {
        if (member !== 'Aashita (You)' && !exp.settledMembers.includes(member)) {
          youAreOwedTotal += perPersonShare;
        }
      });
    } else {
      // Someone else paid! You owe your share unless you settled
      if (!exp.settledMembers.includes('Aashita (You)')) {
        youOweTotal += perPersonShare;
      }
    }
  });

  const totalSharedVolume = splitExpenses.reduce((sum, item) => sum + item.totalAmount, 0);

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#202B36] text-[#FFFFFF] border border-[#6C7A89]/45 text-[#CBD5E1] text-xs font-bold mb-2">
            <Users className="w-4 h-4 text-[#94A3B8]" />
            <span>Group Expense Splitter</span>
          </div>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Split Bills & Shared Expenses
          </h1>
          <p className="text-xs text-[#94A3B8]">
            Easily split trips, restaurant bills, medical invoices, or apartment expenses with friends
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" icon={Users} onClick={() => setAddGroupOpen(true)}>
            New Group
          </Button>
          <Button variant="primary" icon={PlusCircle} onClick={() => setAddExpenseOpen(true)}>
            Add Split Bill
          </Button>
        </div>
      </div>

      {/* Metrics Header */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">You are Owed</span>
          <h3 className="text-2xl font-extrabold text-emerald-300 mt-1">
            {formatCurrency(youAreOwedTotal)}
          </h3>
          <span className="text-[10px] text-[#94A3B8]">Friends owe you for paid bills</span>
        </div>

        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">You Owe Others</span>
          <h3 className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-1">
            {formatCurrency(youOweTotal)}
          </h3>
          <span className="text-[10px] text-[#94A3B8]">Your unpaid share for group bills</span>
        </div>

        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Active Split Groups</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {splitGroups.length} Groups
          </h3>
          <span className="text-[10px] text-[#94A3B8]">Trips, household & bills</span>
        </div>

        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Volume Split</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {formatCurrency(totalSharedVolume)}
          </h3>
          <span className="text-[10px] text-[#94A3B8]">Across all bill entries</span>
        </div>
      </div>

      {/* Main Split Interface: Left Groups Sidebar + Right Group Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Groups List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">Split Groups</h3>
            <span className="text-xs text-[#94A3B8]">{splitGroups.length} total</span>
          </div>

          <div className="space-y-3">
            {splitGroups.map((group) => {
              const isSelected = activeGroup && activeGroup.id === group.id;
              const expenseCount = splitExpenses.filter(e => e.groupId === group.id).length;

              return (
                <div
                  key={group.id}
                  onClick={() => setSelectedGroupId(group.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'border-[#FFFFFF]/60 bg-[#202B36] ring-2 ring-[#6C7A89] shadow-md'
                      : 'border-[#6C7A89]/30 bg-[#18212A] hover:border-[#FFFFFF]/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-bold text-[#FFFFFF] truncate">
                      {group.name}
                    </h4>
                    <Badge variant="sage">{group.category}</Badge>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#FFFFFF]" /> {group.members.length} members
                    </span>
                    <span>{expenseCount} bills recorded</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Active Group Panel */}
        <div className="lg:col-span-2 space-y-6">
          {activeGroup ? (
            <>
              {/* Active Group Header */}
              <div className="fin-card p-6 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#6C7A89]/30 pb-4">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#FFFFFF]">
                      {activeGroup.name}
                    </h2>
                    <p className="text-xs text-[#94A3B8] mt-0.5">
                      Created on {formatDate(activeGroup.createdAt)} • Category: {activeGroup.category}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="primary" size="sm" icon={Receipt} onClick={() => setAddExpenseOpen(true)}>
                      Add Bill
                    </Button>
                    <button
                      onClick={() => setDeleteGroupId(activeGroup.id)}
                      className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-xl transition-colors"
                      title="Delete Split Group"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Members Avatars Row */}
                <div className="pt-4">
                  <span className="text-xs font-bold text-[#94A3B8] uppercase block mb-2">
                    Group Members ({activeGroup.members.length})
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeGroup.members.map((member, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-semibold rounded-full bg-[#202B36] text-[#FFFFFF] border border-[#6C7A89]/45 text-[#CBD5E1] border border-[#6C7A89]/45 flex items-center gap-1.5"
                      >
                        <UserCheck className="w-3.5 h-3.5 text-[#94A3B8]" />
                        {member}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Group Bills & Settlement Feed */}
              <div className="fin-card p-6 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 space-y-4">
                <div className="flex items-center justify-between border-b border-[#6C7A89]/30 pb-3">
                  <h3 className="text-base font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
                    Group Bills & Settlement Breakdown
                  </h3>
                  <span className="text-xs text-[#94A3B8]">
                    {groupExpenses.length} bills in this group
                  </span>
                </div>

                {groupExpenses.length === 0 ? (
                  <div className="p-8 text-center text-xs text-[#94A3B8]">
                    No bills added to this group yet. Click <strong>"Add Bill"</strong> to split an expense!
                  </div>
                ) : (
                  <div className="space-y-4 divide-y divide-[#6C7A89]/20">
                    {groupExpenses.map((exp) => {
                      const perPerson = exp.totalAmount / exp.members.length;

                      return (
                        <div key={exp.id} className="pt-4 first:pt-0 space-y-3">
                          {/* Bill Header */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <Receipt className="w-4 h-4 text-[#FFFFFF]" />
                                <h4 className="text-sm font-bold text-[#FFFFFF]">
                                  {exp.title}
                                </h4>
                              </div>
                              <span className="text-[11px] text-[#94A3B8] block mt-0.5">
                                Paid by <strong>{exp.paidBy}</strong> on {formatDate(exp.date)}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <div className="text-right">
                                <span className="text-base font-extrabold text-[#FFFFFF] block">
                                  {formatCurrency(exp.totalAmount)}
                                </span>
                                <span className="text-[10px] text-[#94A3B8]">
                                  ({formatCurrency(perPerson)} / person)
                                </span>
                              </div>
                              <button
                                onClick={() => setDeleteExpenseId(exp.id)}
                                className="p-1 text-rose-500 hover:bg-rose-500/10 rounded-lg"
                                title="Delete bill"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Member Share Settlement Buttons */}
                          <div className="p-3 rounded-xl bg-[#18212A] border border-[#6C7A89]/30 text-xs space-y-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                              Member Shares ({formatCurrency(perPerson)} each):
                            </span>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {exp.members.map((member) => {
                                const isPayer = member === exp.paidBy;
                                const isSettled = isPayer || exp.settledMembers.includes(member);

                                return (
                                  <div
                                    key={member}
                                    className="flex items-center justify-between p-2 rounded-lg bg-[#202B36] border border-[#6C7A89]/30"
                                  >
                                    <span className="text-xs font-semibold text-[#FFFFFF]">
                                      {member} {isPayer && <span className="text-[10px] text-[#FFFFFF] font-normal">(Payer)</span>}
                                    </span>

                                    {isPayer ? (
                                      <Badge variant="sage">Paid Total</Badge>
                                    ) : isSettled ? (
                                      <button
                                        onClick={() => settleMemberExpense(exp.id, member)}
                                        className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded-full hover:bg-emerald-500/20"
                                      >
                                        <CheckCircle2 className="w-3 h-3" /> Settled
                                      </button>
                                    ) : (
                                      <button
                                        onClick={() => settleMemberExpense(exp.id, member)}
                                        className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 bg-amber-500/15 px-2.5 py-0.5 rounded-full hover:bg-amber-500/30 transition-colors"
                                      >
                                        Settle ₹{perPerson.toFixed(0)}
                                      </button>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="p-12 text-center fin-card rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
              <Users className="w-12 h-12 text-[#FFFFFF] mx-auto mb-3" />
              <h3 className="text-lg font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">No Split Group Selected</h3>
              <p className="text-xs text-[#94A3B8] mt-1 mb-4">Create a split group to start dividing trip or bill expenses.</p>
              <Button variant="primary" icon={PlusCircle} onClick={() => setAddGroupOpen(true)}>
                Create Group
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <AddSplitGroupModal isOpen={addGroupOpen} onClose={() => setAddGroupOpen(false)} />
      <AddSplitExpenseModal
        isOpen={addExpenseOpen}
        onClose={() => setAddExpenseOpen(false)}
        selectedGroup={activeGroup}
      />

      <ConfirmDialog
        isOpen={!!deleteGroupId}
        onClose={() => setDeleteGroupId(null)}
        onConfirm={() => {
          deleteSplitGroup(deleteGroupId);
          setDeleteGroupId(null);
        }}
        title="Delete Split Group"
        message="Are you sure you want to delete this split group and all its recorded bills?"
      />

      <ConfirmDialog
        isOpen={!!deleteExpenseId}
        onClose={() => setDeleteExpenseId(null)}
        onConfirm={() => {
          deleteSplitExpense(deleteExpenseId);
          setDeleteExpenseId(null);
        }}
        title="Delete Split Bill"
        message="Are you sure you want to remove this split bill item?"
      />
    </LayoutWrapper>
  );
};

export default SplitBills;
