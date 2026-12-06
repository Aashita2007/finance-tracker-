import React, { useState } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Badge from '../components/common/Badge';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { Search, ArrowUpRight, ArrowDownLeft, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate } from '../utils/formatters';

const categoryOptions = [
  'All', 'Salary', 'Food', 'Shopping', 'Bills', 'Travel', 'Freelancing',
  'Rent', 'Subscription', 'Investment', 'Healthcare', 'Entertainment', 'Others'
];

const typeOptions = ['All', 'Income', 'Expense'];
const paymentOptions = ['All', 'UPI', 'Bank', 'Card', 'Net Banking', 'Wallet', 'Cash'];

const Transactions = () => {
  const { transactions, deleteTransaction } = useFinance();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [paymentMethod, setPaymentMethod] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteId, setDeleteId] = useState(null);

  const itemsPerPage = 6;

  const filtered = transactions.filter(t => {
    const matchesSearch = !search || t.description.toLowerCase().includes(search.toLowerCase());
    const matchesCat = category === 'All' || t.category === category;
    const matchesType = typeFilter === 'All' || t.type === typeFilter;
    const matchesPay = paymentMethod === 'All' || t.paymentMethod === paymentMethod;
    return matchesSearch && matchesCat && matchesType && matchesPay;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginatedList = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const totalIncomeCount = transactions.filter(t => t.type === 'Income').length;
  const totalExpenseCount = transactions.filter(t => t.type === 'Expense').length;

  return (
    <LayoutWrapper>
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
          Transaction History
        </h1>
        <p className="text-xs text-[#94A3B8]">Complete record of all cash inflows and outflows</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Transactions</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {transactions.length} items
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Income Credits</span>
          <h3 className="text-2xl font-extrabold text-emerald-300 mt-1">
            {totalIncomeCount} transactions
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Expense Debits</span>
          <h3 className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-1">
            {totalExpenseCount} transactions
          </h3>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="fin-card p-4 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          placeholder="Search description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          icon={Search}
        />
        <Select
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          options={categoryOptions}
        />
        <Select
          label="Transaction Type"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          options={typeOptions}
        />
        <Select
          label="Payment Method"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          options={paymentOptions}
        />
      </div>

      {/* Transactions Table */}
      <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#6C7A89]/30 text-[#94A3B8] font-bold uppercase">
                <th className="pb-3 px-2">Date</th>
                <th className="pb-3 px-2">Description</th>
                <th className="pb-3 px-2">Category</th>
                <th className="pb-3 px-2">Payment Method</th>
                <th className="pb-3 px-2">Type</th>
                <th className="pb-3 px-2 text-right">Amount</th>
                <th className="pb-3 px-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#6C7A89]/20">
              {paginatedList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-xs text-[#94A3B8]">
                    No transactions match your criteria.
                  </td>
                </tr>
              ) : (
                paginatedList.map((item) => {
                  const isIncome = item.type === 'Income';
                  return (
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
                      <td className="py-3 px-2 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1 font-semibold ${isIncome ? 'text-emerald-300' : 'text-rose-600 dark:text-rose-400'}`}>
                          {isIncome ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownLeft className="w-3.5 h-3.5" />}
                          {item.type}
                        </span>
                      </td>
                      <td className={`py-3 px-2 text-right font-extrabold whitespace-nowrap ${isIncome ? 'text-emerald-300' : 'text-[#FFFFFF]'}`}>
                        {isIncome ? '+' : '-'}{formatCurrency(item.amount)}
                      </td>
                      <td className="py-3 px-2 text-center whitespace-nowrap">
                        <button
                          onClick={() => setDeleteId(item.id)}
                          className="p-1 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                          title="Delete transaction"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination UI */}
        <div className="flex items-center justify-between pt-4 mt-2 border-t border-[#6C7A89]/30 text-xs">
          <span className="text-[#94A3B8]">
            Showing page <span className="font-bold text-[#FFFFFF]">{currentPage}</span> of <span className="font-bold text-[#FFFFFF]">{totalPages}</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-[#6C7A89]/30 disabled:opacity-40 hover:bg-[#18212A]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-[#6C7A89]/30 disabled:opacity-40 hover:bg-[#18212A]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteTransaction(deleteId)}
        title="Delete Transaction"
        message="Are you sure you want to delete this transaction entry?"
      />
    </LayoutWrapper>
  );
};

export default Transactions;
