import React, { useState, useRef } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { useFinance } from '../../context/FinanceContext';
import { useToast } from '../../context/ToastContext';
import { UploadCloud, FileText, X, Image as ImageIcon } from 'lucide-react';

const expenseCategories = [
  'Food', 'Transport', 'Rent', 'Bills', 'Shopping', 'Education',
  'Healthcare', 'Entertainment', 'Travel', 'Subscription', 'Investment', 'Others'
];

const paymentMethods = [
  'UPI', 'Cash', 'Credit Card', 'Debit Card', 'Net Banking', 'Wallet'
];

const AddExpenseModal = ({ isOpen, onClose }) => {
  const { addTransaction } = useFinance();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    amount: '',
    category: 'Food',
    subCategory: '',
    paymentMethod: 'UPI',
    date: new Date().toISOString().split('T')[0],
    description: '',
    notes: ''
  });

  const [receiptFile, setReceiptFile] = useState(null);
  const [receiptPreview, setReceiptPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileSelect = (file) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('File size exceeds 5MB limit.', 'error');
      return;
    }

    setReceiptFile(file);
    if (file.type.startsWith('image/')) {
      setReceiptPreview(URL.createObjectURL(file));
    } else {
      setReceiptPreview(null);
    }
    showToast(`Receipt attached: ${file.name}`, 'success');
  };

  const handleInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  };

  const removeReceipt = () => {
    setReceiptFile(null);
    setReceiptPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    showToast('Receipt removed', 'info');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.description) return;

    addTransaction({
      ...formData,
      type: 'Expense',
      amount: Number(formData.amount),
      receiptName: receiptFile ? receiptFile.name : null
    });

    setFormData({
      amount: '',
      category: 'Food',
      subCategory: '',
      paymentMethod: 'UPI',
      date: new Date().toISOString().split('T')[0],
      description: '',
      notes: ''
    });
    setReceiptFile(null);
    setReceiptPreview(null);

    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Expense" maxWidth="max-w-lg">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Amount (₹)"
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="e.g. 1500"
            required
          />
          <Input
            label="Date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            options={expenseCategories}
          />
          <Input
            label="Sub-category (Optional)"
            name="subCategory"
            value={formData.subCategory}
            onChange={handleChange}
            placeholder="e.g. Dining Out"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Payment Method"
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            options={paymentMethods}
          />
          <Input
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="e.g. Team Lunch at Bistro"
            required
          />
        </div>

        <Input
          label="Notes (Optional)"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Additional comments or tags..."
        />

        {/* Working Receipt Upload */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            Receipt Upload (Optional)
          </label>

          {/* Hidden File Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleInputChange}
            accept="image/*,application/pdf"
            className="hidden"
          />

          {!receiptFile ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-[#FFFFFF]/60 bg-[#6C7A89]/25 scale-[1.01]'
                  : 'border-[#6C7A89]/30 bg-[#202B36] hover:border-[#FFFFFF]/60'
              }`}
            >
              <UploadCloud className="w-7 h-7 text-[#FFFFFF] mb-1.5 animate-pulse" />
              <span className="text-xs font-medium text-[#FFFFFF]">
                Drag & drop receipt image or <span className="text-[#FFFFFF] font-extrabold underline">browse</span>
              </span>
              <span className="text-[10px] text-[#FFFFFF] mt-1">Supports PNG, JPG, PDF up to 5MB</span>
            </div>
          ) : (
            <div className="p-3 rounded-xl border border-[#6C7A89]/45 bg-[#161E26] flex items-center justify-between gap-3 animate-fade-in">
              <div className="flex items-center gap-3 overflow-hidden">
                {receiptPreview ? (
                  <img
                    src={receiptPreview}
                    alt="Receipt preview"
                    className="w-12 h-12 rounded-lg object-cover border border-[#6C7A89]/40 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-[#6C7A89]/25 text-[#FFFFFF] flex items-center justify-center shrink-0">
                    <FileText className="w-6 h-6" />
                  </div>
                )}
                <div className="truncate">
                  <span className="text-xs font-bold text-[#FFFFFF] block truncate">
                    {receiptFile.name}
                  </span>
                  <span className="text-[10px] text-[#FFFFFF] block">
                    {(receiptFile.size / 1024).toFixed(1)} KB • Attached
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={removeReceipt}
                className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors"
                title="Remove receipt file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-[#6C7A89]/30">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save Expense
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddExpenseModal;
