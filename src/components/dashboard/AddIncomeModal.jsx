import React, { useState } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { useFinance } from '../../context/FinanceContext';

const incomeSources = ['Salary', 'Freelancing', 'Business', 'Investment', 'Bonus', 'Other'];
const paymentMethods = ['UPI', 'Bank Deposit', 'Cash', 'Cheque', 'Card'];

const AddIncomeModal = ({ isOpen, onClose }) => {
  const { addTransaction } = useFinance();

  const [formData, setFormData] = useState({
    amount: '',
    category: 'Salary',
    paymentMethod: 'Bank Deposit',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.description) return;

    addTransaction({
      ...formData,
      type: 'Income',
      amount: Number(formData.amount)
    });

    setFormData({
      amount: '',
      category: 'Salary',
      paymentMethod: 'Bank Deposit',
      date: new Date().toISOString().split('T')[0],
      description: ''
    });

    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Income" maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Amount (₹)"
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="e.g. 50000"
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

        <Select
          label="Income Source / Category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          options={incomeSources}
        />

        <Select
          label="Deposit Payment Method"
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
          placeholder="e.g. Monthly Salary or Client Project"
          required
        />

        <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-[#6C7A89]/30">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save Income
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddIncomeModal;
