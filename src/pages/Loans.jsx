import React, { useState } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import ProgressBar from '../components/common/ProgressBar';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { PlusCircle, Building2, CreditCard, CheckCircle, Trash2, ArrowUpRight } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/formatters';

const Loans = () => {
  const { loans, addLoan, payEMI, deleteLoan } = useFinance();

  const [addLoanOpen, setAddLoanOpen] = useState(false);
  const [payEmiLoanId, setPayEmiLoanId] = useState(null);
  const [emiAmountInput, setEmiAmountInput] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    principal: '',
    paid: '0',
    monthlyEMI: '',
    lender: 'HDFC Bank',
    interestRate: '8.5%'
  });

  const totalPrincipal = loans.reduce((sum, item) => sum + item.principal, 0);
  const totalPaid = loans.reduce((sum, item) => sum + item.paid, 0);
  const totalRemaining = Math.max(0, totalPrincipal - totalPaid);
  const totalMonthlyEMI = loans.reduce((sum, item) => sum + item.monthlyEMI, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.principal || !formData.monthlyEMI) return;
    addLoan(formData);
    setFormData({
      name: '',
      principal: '',
      paid: '0',
      monthlyEMI: '',
      lender: 'HDFC Bank',
      interestRate: '8.5%'
    });
    setAddLoanOpen(false);
  };

  const handleEmiSubmit = (e) => {
    e.preventDefault();
    if (!emiAmountInput || Number(emiAmountInput) <= 0) return;
    payEMI(payEmiLoanId, Number(emiAmountInput));
    setPayEmiLoanId(null);
    setEmiAmountInput('');
  };

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Loans & Debt Management
          </h1>
          <p className="text-xs text-[#94A3B8]">Monitor debt principal, repayments and monthly EMI commitments</p>
        </div>
        <Button variant="primary" icon={PlusCircle} onClick={() => setAddLoanOpen(true)}>
          Add Loan Record
        </Button>
      </div>

      {/* Summary Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Debt Principal</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {formatCurrency(totalPrincipal)}
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Paid Off</span>
          <h3 className="text-2xl font-extrabold text-emerald-300 mt-1">
            {formatCurrency(totalPaid)}
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Total Remaining Debt</span>
          <h3 className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-1">
            {formatCurrency(totalRemaining)}
          </h3>
        </div>
        <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          <span className="text-xs font-bold text-[#94A3B8] uppercase">Monthly EMI Obligation</span>
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent mt-1">
            {formatCurrency(totalMonthlyEMI)}
          </h3>
        </div>
      </div>

      {/* Debt Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {loans.map((item) => {
          const progress = item.principal > 0 ? Math.min(100, Math.round((item.paid / item.principal) * 100)) : 0;

          return (
            <div
              key={item.id}
              className="fin-card fin-card-hover p-6 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-[#18212A] text-[#FFFFFF]">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">{item.name}</h3>
                      <span className="text-xs text-[#94A3B8]">{item.lender} ({item.interestRate})</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setDeleteId(item.id)}
                    className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-lg"
                    title="Remove loan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs p-3 rounded-xl bg-[#18212A] border border-[#6C7A89]/30 mb-4">
                  <div>
                    <span className="text-[#94A3B8] text-[10px] block">Principal</span>
                    <span className="font-extrabold text-[#FFFFFF] text-sm">
                      {formatCurrency(item.principal)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#94A3B8] text-[10px] block">Paid</span>
                    <span className="font-extrabold text-emerald-300 text-sm">
                      {formatCurrency(item.paid)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#94A3B8] text-[10px] block">Remaining</span>
                    <span className="font-extrabold text-rose-600 dark:text-rose-400 text-sm">
                      {formatCurrency(item.remaining)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#94A3B8]">Repayment Progress</span>
                    <span className="text-[#FFFFFF]">{progress}%</span>
                  </div>
                  <ProgressBar progress={progress} color="bg-[#6C7A89]" height="h-3" />
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#6C7A89]/30 flex items-center justify-between">
                <span className="text-xs text-[#94A3B8]">
                  Monthly EMI: <strong className="text-[#FFFFFF] text-sm">{formatCurrency(item.monthlyEMI)}</strong>
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => { setPayEmiLoanId(item.id); setEmiAmountInput(item.monthlyEMI.toString()); }}
                >
                  Pay EMI
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Loan Modal */}
      <Modal isOpen={addLoanOpen} onClose={() => setAddLoanOpen(false)} title="Add Loan Record" maxWidth="max-w-md">
        <form onSubmit={handleAddSubmit} className="flex flex-col gap-4">
          <Input
            label="Loan Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Home Loan or Personal Loan"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Principal Total (₹)"
              type="number"
              name="principal"
              value={formData.principal}
              onChange={handleChange}
              placeholder="e.g. 200000"
              required
            />
            <Input
              label="Monthly EMI (₹)"
              type="number"
              name="monthlyEMI"
              value={formData.monthlyEMI}
              onChange={handleChange}
              placeholder="e.g. 5000"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Lender Bank"
              name="lender"
              value={formData.lender}
              onChange={handleChange}
            />
            <Input
              label="Interest Rate"
              name="interestRate"
              value={formData.interestRate}
              onChange={handleChange}
            />
          </div>
          <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-[#6C7A89]/30">
            <Button variant="outline" onClick={() => setAddLoanOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Loan</Button>
          </div>
        </form>
      </Modal>

      {/* Pay EMI Modal */}
      <Modal isOpen={!!payEmiLoanId} onClose={() => setPayEmiLoanId(null)} title="Record EMI Payment" maxWidth="max-w-sm">
        <form onSubmit={handleEmiSubmit} className="flex flex-col gap-4">
          <Input
            label="EMI Payment Amount (₹)"
            type="number"
            value={emiAmountInput}
            onChange={(e) => setEmiAmountInput(e.target.value)}
            required
          />
          <div className="flex justify-end gap-3 mt-2">
            <Button variant="outline" onClick={() => setPayEmiLoanId(null)}>Cancel</Button>
            <Button type="submit" variant="primary">Record Payment</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteLoan(deleteId)}
        title="Delete Loan Record"
        message="Are you sure you want to remove this debt entry?"
      />
    </LayoutWrapper>
  );
};

export default Loans;
