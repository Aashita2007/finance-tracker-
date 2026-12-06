import React, { useState } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { useFinance } from '../../context/FinanceContext';
import { Users } from 'lucide-react';

const groupCategories = ['Trip', 'Healthcare', 'Household', 'Event', 'Dining Out', 'Other'];

const AddSplitGroupModal = ({ isOpen, onClose }) => {
  const { addSplitGroup } = useFinance();

  const [formData, setFormData] = useState({
    name: '',
    category: 'Trip',
    membersInput: 'Aashita (You), Rahul, Priya, Amit'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;

    const membersArray = formData.membersInput
      .split(',')
      .map(m => m.trim())
      .filter(m => m.length > 0);

    addSplitGroup({
      name: formData.name,
      category: formData.category,
      members: membersArray.length > 0 ? membersArray : ['Aashita (You)']
    });

    setFormData({
      name: '',
      category: 'Trip',
      membersInput: 'Aashita (You), Rahul, Priya, Amit'
    });

    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Split Group" maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Group Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Goa Trip 2026 or Hospital Shared Bill"
          required
        />

        <Select
          label="Group Type / Category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          options={groupCategories}
        />

        <Input
          label="Members / People (Comma separated)"
          name="membersInput"
          value={formData.membersInput}
          onChange={handleChange}
          placeholder="e.g. Aashita (You), Rahul, Priya, Amit"
          required
        />

        <p className="text-[11px] text-[#94A3B8]">
          Tip: You can add as many friends or family members as needed. Bill totals will be split between selected group members.
        </p>

        <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-[#6C7A89]/30">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" icon={Users}>
            Create Group
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddSplitGroupModal;
