import React, { useState } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Badge from '../components/common/Badge';
import ConfirmDialog from '../components/common/ConfirmDialog';
import AddExpenseModal from '../components/dashboard/AddExpenseModal';
import { PlusCircle, Search, Trash2, Filter } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate } from '../utils/formatters';

const expenseCategories = [
  'All', 'Food', 'Transport', 'Rent', 'Bills', 'Shopping', 'Education',
  'Healthcare', 'Entertainment', 'Travel', 'Subscription', 'Investment', 'Others'
];

const paymentMethods = ['All', 'UPI', 'Cash', 'Credit Card', 'Debit Card', 'Net Banking', 'Wallet'];

const Expenses = () => {
  const { transactions, deleteTransaction } = useFinance();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [paymentFilter, setPaymentFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const expenseList = transactions.filter(t => t.type === 'Expense');

  const filteredExpenses = expenseList.filter(item => {
    const matchesSearch = !search || item.description.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
    const matchesPay = paymentFilter === 'All' || item.paymentMethod === paymentFilter;
    return matchesSearch && matchesCat && matchesPay;
  });

  const totalExpenseAmount = expenseList.reduce((sum, item) => sum + item.amount, 0);

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Expenses Management
          </h1>
          <p className="text-xs text-[#94A3B8]">Track and control your daily expenditures</p>
        </div>
        <Button variant="primary" icon={PlusCircle} onClick={() => setModalOpen(true)}>
          Add Expense
        </Button>
      </div>

      {/* Summary Card */}
      <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Recorded Expenses</span>
          <h3 className="text-3xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {formatCurrency(totalExpenseAmount)}
          </h3>
        </div>
        <div className="text-xs text-[#94A3B8] text-right">
          <span className="font-bold text-[#FFFFFF]">{filteredExpenses.length}</span> items listed
        </div>
      </div>

      {/* Filters */}
      <div className="fin-card p-4 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Input
          placeholder="Search expenses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          icon={Search}
        />
        <Select
          label="Category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          options={expenseCategories}
        />
        <Select
          label="Payment Method"
          value={paymentFilter}
          onChange={(e) => setPaymentFilter(e.target.value)}
          options={paymentMethods}
        />
      </div>

      {/* Expense Table */}
      <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#6C7A89]/30 text-[#94A3B8] font-bold uppercase">
                <th className="pb-3 px-2">Date</th>
                <th className="pb-3 px-2">Description</th>
                <th className="pb-3 px-2">Category</th>
                <th className="pb-3 px-2">Payment Method</th>
                <th className="pb-3 px-2 text-right">Amount</th>
                <th className="pb-3 px-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#6C7A89]/20">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-xs text-[#94A3B8]">
                    No expense records found.
                  </td>
                </tr>
              ) : (
                filteredExpenses.map((item) => (
                  <tr key={item.id} className="hover:bg-[#18212A] transition-colors">
                    <td className="py-3 px-2 font-medium text-[#94A3B8] whitespace-nowrap">
                      {formatDate(item.date)}
                    </td>
                    <td className="py-3 px-2 font-bold text-[#FFFFFF] whitespace-nowrap">
                      {item.description}
                    </td>
                    <td className="py-3 px-2 whitespace-nowrap">
                      <Badge variant="blue">{item.category}</Badge>
                    </td>
                    <td className="py-3 px-2 text-[#94A3B8] whitespace-nowrap">
                      {item.paymentMethod}
                    </td>
                    <td className="py-3 px-2 text-right font-extrabold text-[#FFFFFF] whitespace-nowrap">
                      -{formatCurrency(item.amount)}
                    </td>
                    <td className="py-3 px-2 text-center whitespace-nowrap">
                      <button
                        onClick={() => setDeleteId(item.id)}
                        className="p-1 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                        title="Delete expense"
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

      <AddExpenseModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteTransaction(deleteId)}
        title="Delete Expense Record"
        message="Are you sure you want to delete this expense item?"
      />
    </LayoutWrapper>
  );
};

export default Expenses;
