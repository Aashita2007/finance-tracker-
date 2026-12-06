import React, { useState } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { useFinance } from '../../context/FinanceContext';

const goalCategories = ['Tech', 'Savings', 'Travel', 'Vehicle', 'Home', 'General'];

const AddGoalModal = ({ isOpen, onClose }) => {
  const { addGoal } = useFinance();

  const [formData, setFormData] = useState({
    title: '',
    targetAmount: '',
    savedAmount: '0',
    targetDate: '2026-12-31',
    category: 'Tech'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.targetAmount) return;

    addGoal({
      ...formData,
      targetAmount: Number(formData.targetAmount),
      savedAmount: Number(formData.savedAmount) || 0
    });

    setFormData({
      title: '',
      targetAmount: '',
      savedAmount: '0',
      targetDate: '2026-12-31',
      category: 'Tech'
    });

    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Savings Goal" maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Goal Name / Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. New Macbook Pro"
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Target Amount (₹)"
            type="number"
            name="targetAmount"
            value={formData.targetAmount}
            onChange={handleChange}
            placeholder="e.g. 100000"
            required
          />

          <Input
            label="Initially Saved (₹)"
            type="number"
            name="savedAmount"
            value={formData.savedAmount}
            onChange={handleChange}
            placeholder="0"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Target Date"
            type="date"
            name="targetDate"
            value={formData.targetDate}
            onChange={handleChange}
            required
          />

          <Select
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            options={goalCategories}
          />
        </div>

        <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-[#6C7A89]/30">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save Goal
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddGoalModal;
