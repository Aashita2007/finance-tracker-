import React, { useState } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { useFinance } from '../../context/FinanceContext';

const categories = [
  'Food', 'Shopping', 'Travel', 'Rent', 'Bills', 'Entertainment',
  'Education', 'Healthcare', 'Subscriptions', 'Investments', 'Others'
];

const AddBudgetModal = ({ isOpen, onClose }) => {
  const { addBudget } = useFinance();

  const [formData, setFormData] = useState({
    category: 'Food',
    allocated: '',
    spent: '0'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.allocated) return;

    addBudget({
      category: formData.category,
      allocated: Number(formData.allocated),
      spent: Number(formData.spent) || 0
    });

    setFormData({
      category: 'Food',
      allocated: '',
      spent: '0'
    });

    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Monthly Budget" maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Select
          label="Budget Category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          options={categories}
        />

        <Input
          label="Monthly Limit Amount (₹)"
          type="number"
          name="allocated"
          value={formData.allocated}
          onChange={handleChange}
          placeholder="e.g. 5000"
          required
        />

        <Input
          label="Initial Spent Amount (₹)"
          type="number"
          name="spent"
          value={formData.spent}
          onChange={handleChange}
          placeholder="0"
        />

        <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-[#6C7A89]/30">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Create Budget
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddBudgetModal;
