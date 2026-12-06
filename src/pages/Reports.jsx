import React, { useState } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Button from '../components/common/Button';
import Select from '../components/common/Select';
import Input from '../components/common/Input';
import ExpenseBreakdownChart from '../components/dashboard/ExpenseBreakdownChart';
import SpendingTrendChart from '../components/dashboard/SpendingTrendChart';
import { Download, FileSpreadsheet, FileText, FileCode, Filter, Sparkles } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatters';

const Reports = () => {
  const { summary, availableMonths, selectedMonth } = useFinance();
  const { user } = useAuth();
  const { showToast } = useToast();
  const currency = user?.currency || '₹';

  const [dateRange, setDateRange] = useState(selectedMonth);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [txTypeFilter, setTxTypeFilter] = useState('All');

  const handleExport = (format) => {
    showToast(`Generating ${format} report... Download started!`, 'info');
    setTimeout(() => {
      showToast(`${format} report exported successfully!`, 'success');
    }, 1200);
  };

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Financial Reports
          </h1>
          <p className="text-xs text-[#94A3B8]">Generate comprehensive PDF statements and CSV exports</p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" icon={FileText} onClick={() => handleExport('PDF')}>
            Download PDF
          </Button>
          <Button variant="secondary" size="sm" icon={FileSpreadsheet} onClick={() => handleExport('CSV')}>
            Export CSV
          </Button>
          <Button variant="primary" size="sm" icon={Download} onClick={() => handleExport('Excel')}>
            Export Excel
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="fin-card p-4 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Select
          label="Reporting Period"
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          options={[...availableMonths, 'Year 2026']}
        />
        <Select
          label="Category Filter"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          options={['All Categories', 'Food', 'Shopping', 'Bills', 'Travel', 'Rent', 'Salary']}
        />
        <Select
          label="Transaction Type"
          value={txTypeFilter}
          onChange={(e) => setTxTypeFilter(e.target.value)}
          options={['All Types', 'Income Only', 'Expenses Only']}
        />
      </div>

      {/* Report Live Preview Container */}
      <div className="fin-card p-8 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 space-y-8">
        {/* Statement Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-[#6C7A89]/30 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <img src="./logo.jpg" alt="FinTrack Logo" className="w-8 h-8 rounded-lg object-cover shadow-sm ring-1 ring-[#6C7A89]" />
              <span className="font-extrabold text-xl text-[#FFFFFF]">FinTrack Official Statement</span>
            </div>
            <p className="text-xs text-[#94A3B8]">Generated for {user?.name || 'User'} • Period: {dateRange}</p>
          </div>
          <div className="text-right text-xs text-[#94A3B8]">
            <span>Statement Ref: <strong>#FIN-2026-0831</strong></span>
            <span className="block">Status: <strong className="text-emerald-300">Verified Ledger</strong></span>
          </div>
        </div>

        {/* Summary Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#18212A] border border-[#6C7A89]/30">
            <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Income</span>
            <p className="text-2xl font-black bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
              {formatCurrency(summary.totalIncome, currency)}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#18212A] border border-[#6C7A89]/30">
            <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Expenses</span>
            <p className="text-2xl font-black bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
              {formatCurrency(summary.totalExpenses, currency)}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#18212A] border border-[#6C7A89]/30">
            <span className="text-xs font-bold text-[#94A3B8] uppercase">Net Savings Surplus</span>
            <p className="text-2xl font-black text-emerald-300 mt-1">
              {formatCurrency(summary.totalSavings, currency)}
            </p>
          </div>
        </div>

        {/* Embedded Visual Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
          <ExpenseBreakdownChart />
          <SpendingTrendChart />
        </div>
      </div>
    </LayoutWrapper>
  );
};

export default Reports;
