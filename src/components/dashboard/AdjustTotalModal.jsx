import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import { Plus, Minus, RefreshCw, Trash2 } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency } from '../../utils/formatters';

const TARGETS = [
  { id: 'balance', label: 'Total Balance' },
  { id: 'income', label: 'Total Income' },
  { id: 'expense', label: 'Total Expenses' }
];

const MODES = [
  { id: 'add', label: 'Add New', icon: Plus },
  { id: 'subtract', label: 'Remove', icon: Minus },
  { id: 'replace', label: 'Replace', icon: RefreshCw }
];

const AdjustTotalModal = ({ isOpen, onClose, initialTarget = 'balance' }) => {
  const { summary, adjustTotal } = useFinance();
  const { user } = useAuth();
  const currency = user?.currency || '₹';

  const [target, setTarget] = useState(initialTarget);
  const [mode, setMode] = useState('add');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTarget(initialTarget || 'balance');
      setMode('add');
      setAmount('');
      setNote('');
    }
  }, [isOpen, initialTarget]);

  const currentVal =
    target === 'income'
      ? summary.totalIncome
      : target === 'expense'
      ? summary.totalExpenses
      : summary.totalBalance;

  const numericAmount = Math.max(0, Number(amount) || 0);
  const previewVal =
    mode === 'add'
      ? currentVal + numericAmount
      : mode === 'subtract'
      ? Math.max(0, currentVal - numericAmount)
      : numericAmount;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode !== 'replace' && numericAmount <= 0) return;
    adjustTotal({ target, mode, amount: numericAmount, note: note.trim() });
    onClose();
  };

  const handleClearToZero = () => {
    adjustTotal({ target, mode: 'clear' });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Adjust or Clear Total Amount" maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Select Target Metric */}
        <div>
          <label className="text-xs font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent uppercase block mb-1.5">
            Select Total to Update
          </label>
          <div className="grid grid-cols-3 gap-2">
            {TARGETS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTarget(item.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  target === item.id
                    ? 'bg-gradient-to-r from-[#2A3744] to-[#6C7A89]/70 text-[#FFFFFF] border-[#FFFFFF]/45 shadow-sm'
                    : 'bg-[#161E26] text-[#94A3B8] border-[#6C7A89]/35 hover:text-[#FFFFFF]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Select Operation */}
        <div>
          <label className="text-xs font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent uppercase block mb-1.5">
            Action
          </label>
          <div className="grid grid-cols-3 gap-2">
            {MODES.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    mode === m.id
                      ? 'bg-[#2B3947] text-[#FFFFFF] border-[#FFFFFF]/60 shadow-sm'
                      : 'bg-[#161E26] text-[#6C7A89] border-[#6C7A89]/35 hover:text-[#FFFFFF]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Preview Banner */}
        <div className="p-3.5 rounded-xl bg-[#161E26] border border-[#6C7A89]/35 flex items-center justify-between text-xs">
          <div>
            <span className="text-[#6C7A89] block">Current</span>
            <span className="font-extrabold text-sm bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
              {formatCurrency(currentVal, currency)}
            </span>
          </div>
          <span className="font-bold text-[#6C7A89]">→</span>
          <div className="text-right">
            <span className="text-[#6C7A89] block">New Total</span>
            <span className="font-extrabold text-sm text-emerald-300">
              {formatCurrency(previewVal, currency)}
            </span>
          </div>
        </div>

        {/* Amount & Note */}
        <Input
          label={
            mode === 'add'
              ? `Amount to Add (${currency})`
              : mode === 'subtract'
              ? `Amount to Remove (${currency})`
              : `New Total Amount (${currency})`
          }
          type="number"
          min="0"
          step="any"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0"
          required={mode !== 'replace'}
        />

        <Input
          label="Note (Optional)"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Opening balance, Cash deposit, Correction"
        />

        {/* Clear Old Amount Action + Save */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-2">
          <Button
            type="button"
            variant="danger"
            icon={Trash2}
            onClick={handleClearToZero}
            className="w-full sm:w-auto"
          >
            Clear Old ({formatCurrency(0, currency)})
          </Button>
          <Button type="submit" variant="primary" fullWidth>
            {mode === 'add'
              ? 'Add to Total'
              : mode === 'subtract'
              ? 'Remove Amount'
              : 'Update Total'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AdjustTotalModal;
