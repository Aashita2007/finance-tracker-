import React, { useState } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Badge from '../components/common/Badge';
import ConfirmDialog from '../components/common/ConfirmDialog';
import AddIncomeModal from '../components/dashboard/AddIncomeModal';
import { PlusCircle, Search, TrendingUp, Calendar, Trash2, ArrowUpRight } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate } from '../utils/formatters';

const Income = () => {
  const { transactions, deleteTransaction } = useFinance();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const incomeList = transactions.filter(t => t.type === 'Income');

  const filteredIncome = incomeList.filter(item => {
    const matchesSearch = !search || item.description.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const totalIncome = incomeList.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const currentMonthPrefix = new Date().toISOString().slice(0, 7);
  const thisMonthIncome = incomeList
    .filter((item) => (item.date || '').startsWith(currentMonthPrefix))
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const distinctMonths = new Set(incomeList.map((item) => (item.date || '').slice(0, 7)).filter(Boolean)).size;
  const avgMonthly = distinctMonths > 0 ? Math.round(totalIncome / distinctMonths) : 0;

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Income Management
          </h1>
          <p className="text-xs text-[#94A3B8]">Monitor your revenue streams and salary deposits</p>
        </div>
        <Button variant="primary" icon={PlusCircle} onClick={() => setModalOpen(true)}>
          Add Income
        </Button>
      </div>

      {/* Metrics Header */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Income Recorded</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-2">
            {formatCurrency(totalIncome)}
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">This Month Income</span>
          <h3 className="text-2xl font-extrabold text-emerald-300 mt-2">
            {formatCurrency(thisMonthIncome)}
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Average Monthly Income</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-2">
            {formatCurrency(avgMonthly)}
          </h3>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="fin-card p-4 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="w-full sm:w-72">
          <Input
            placeholder="Search income sources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            icon={Search}
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            options={['All', 'Salary', 'Freelancing', 'Business', 'Investment', 'Bonus', 'Other']}
          />
        </div>
      </div>

      {/* Income Table */}
      <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#6C7A89]/30 text-[#94A3B8] font-bold uppercase">
                <th className="pb-3 px-2">Date</th>
                <th className="pb-3 px-2">Source / Description</th>
                <th className="pb-3 px-2">Category</th>
                <th className="pb-3 px-2">Payment Method</th>
                <th className="pb-3 px-2 text-right">Amount</th>
                <th className="pb-3 px-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#6C7A89]/20">
              {filteredIncome.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-xs text-[#94A3B8]">
                    No income transactions found.
                  </td>
                </tr>
              ) : (
                filteredIncome.map((item) => (
                  <tr key={item.id} className="hover:bg-[#18212A] transition-colors">
                    <td className="py-3 px-2 font-medium text-[#94A3B8] whitespace-nowrap">
                      {formatDate(item.date)}
                    </td>
                    <td className="py-3 px-2 font-bold text-[#FFFFFF] whitespace-nowrap">
                      {item.description}
                    </td>
                    <td className="py-3 px-2 whitespace-nowrap">
                      <Badge variant="sage">{item.category}</Badge>
                    </td>
                    <td className="py-3 px-2 text-[#94A3B8] whitespace-nowrap">
                      {item.paymentMethod}
                    </td>
                    <td className="py-3 px-2 text-right font-extrabold text-emerald-300 whitespace-nowrap">
                      +{formatCurrency(item.amount)}
                    </td>
                    <td className="py-3 px-2 text-center whitespace-nowrap">
                      <button
                        onClick={() => setDeleteId(item.id)}
                        className="p-1 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                        title="Delete income record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AddIncomeModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteTransaction(deleteId)}
        title="Delete Income Record"
        message="Are you sure you want to delete this income entry?"
      />
    </LayoutWrapper>
  );
};

export default Income;
