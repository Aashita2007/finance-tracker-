import React, { useState } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { useFinance } from '../../context/FinanceContext';
import { Receipt } from 'lucide-react';

const AddSplitExpenseModal = ({ isOpen, onClose, selectedGroup }) => {
  const { addSplitExpense, splitGroups } = useFinance();

  const activeGroup = selectedGroup || (splitGroups.length > 0 ? splitGroups[0] : null);

  const [formData, setFormData] = useState({
    groupId: activeGroup ? activeGroup.id : '',
    title: '',
    totalAmount: '',
    paidBy: activeGroup && activeGroup.members.length > 0 ? activeGroup.members[0] : 'Aashita (You)',
    date: new Date().toISOString().split('T')[0]
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.totalAmount) return;

    const group = splitGroups.find(g => g.id === (formData.groupId || activeGroup?.id));

    addSplitExpense({
      ...formData,
      groupId: formData.groupId || activeGroup?.id,
      totalAmount: Number(formData.totalAmount),
      members: group ? group.members : ['Aashita (You)']
    });

    setFormData({
      groupId: activeGroup ? activeGroup.id : '',
      title: '',
      totalAmount: '',
      paidBy: activeGroup && activeGroup.members.length > 0 ? activeGroup.members[0] : 'Aashita (You)',
      date: new Date().toISOString().split('T')[0]
    });

    onClose();
  };

  if (!activeGroup && splitGroups.length === 0) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Add Split Bill">
        <p className="text-xs text-[#94A3B8] mb-4">Please create a Split Group first before adding bills.</p>
        <Button variant="outline" onClick={onClose}>Close</Button>
      </Modal>
    );
  }

  const currentGroup = splitGroups.find(g => g.id === (formData.groupId || activeGroup?.id)) || activeGroup;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Split Bill" maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Select
          label="Select Group"
          name="groupId"
          value={formData.groupId || activeGroup?.id}
          onChange={handleChange}
          options={splitGroups.map(g => ({ label: g.name, value: g.id }))}
        />

        <Input
          label="Bill / Expense Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Dinner, Hospital Admission, Scuba Package"
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Total Bill Amount (₹)"
            type="number"
            name="totalAmount"
            value={formData.totalAmount}
            onChange={handleChange}
            placeholder="e.g. 6000"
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

        <Select
          label="Who Paid the Bill?"
          name="paidBy"
          value={formData.paidBy}
          onChange={handleChange}
          options={currentGroup ? currentGroup.members : ['Aashita (You)']}
        />

        {formData.totalAmount && currentGroup && (
          <div className="p-3 rounded-xl bg-[#18212A] border border-[#6C7A89]/30 text-xs">
            <span className="font-bold text-[#FFFFFF] block mb-1">Split Summary (Equal Split):</span>
            <span className="text-[#94A3B8]">
              ₹{Number(formData.totalAmount)} divided equally among {currentGroup.members.length} members = <strong className="text-[#FFFFFF]">₹{(Number(formData.totalAmount) / currentGroup.members.length).toFixed(2)} each</strong>
            </span>
          </div>
        )}

        <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-[#6C7A89]/30">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" icon={Receipt}>
            Save Split Bill
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddSplitExpenseModal;
