import React, { useState } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { PlusCircle, Repeat, Play, Pause, Trash2, Calendar } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate } from '../utils/formatters';

const Recurring = () => {
  const { recurring, toggleRecurringStatus, deleteRecurring, addRecurring } = useFinance();

  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    frequency: 'Monthly',
    nextPayment: '2026-09-01',
    category: 'Rent',
    paymentMethod: 'Net Banking'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount) return;

    addRecurring(formData);
    setFormData({
      title: '',
      amount: '',
      frequency: 'Monthly',
      nextPayment: '2026-09-01',
      category: 'Rent',
      paymentMethod: 'Net Banking'
    });
    setModalOpen(false);
  };

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Recurring Payments Manager
          </h1>
          <p className="text-xs text-[#94A3B8]">Automate cash outflows & salary schedules</p>
        </div>
        <Button variant="primary" icon={PlusCircle} onClick={() => setModalOpen(true)}>
          Add Recurring Payment
        </Button>
      </div>

      {/* List Table / Cards */}
      <div className="fin-card p-5 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#6C7A89]/30 text-[#94A3B8] font-bold uppercase">
                <th className="pb-3 px-2">Title</th>
                <th className="pb-3 px-2">Category</th>
                <th className="pb-3 px-2">Frequency</th>
                <th className="pb-3 px-2">Next Payment</th>
                <th className="pb-3 px-2">Status</th>
                <th className="pb-3 px-2 text-right">Amount</th>
                <th className="pb-3 px-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#6C7A89]/20">
              {recurring.map((item) => {
                const isActive = item.status === 'Active';
                const isIncome = item.type === 'Income';

                return (
                  <tr key={item.id} className="hover:bg-[#18212A] transition-colors">
                    <td className="py-3 px-2 font-bold text-[#FFFFFF] whitespace-nowrap">
                      {item.title}
                    </td>
                    <td className="py-3 px-2 whitespace-nowrap">
                      <Badge variant="blue">{item.category}</Badge>
                    </td>
                    <td className="py-3 px-2 text-[#94A3B8] font-medium whitespace-nowrap">
                      {item.frequency}
                    </td>
                    <td className="py-3 px-2 text-[#94A3B8] whitespace-nowrap">
                      {formatDate(item.nextPayment)}
                    </td>
                    <td className="py-3 px-2 whitespace-nowrap">
                      {item.status === 'Active' && <Badge variant="success">Active</Badge>}
                      {item.status === 'Upcoming' && <Badge variant="warning">Upcoming</Badge>}
                      {item.status === 'Paused' && <Badge variant="default">Paused</Badge>}
                    </td>
                    <td className={`py-3 px-2 text-right font-extrabold whitespace-nowrap ${isIncome ? 'text-emerald-300' : 'text-[#FFFFFF]'}`}>
                      {isIncome ? '+' : '-'}{formatCurrency(item.amount)}
                    </td>
                    <td className="py-3 px-2 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => toggleRecurringStatus(item.id)}
                          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#FFFFFF] hover:text-[#FFFFFF] hover:bg-[#64748B]/10"
                          title={isActive ? "Pause schedule" : "Activate schedule"}
                        >
                          {isActive ? <Pause className="w-4 h-4 text-amber-600" /> : <Play className="w-4 h-4 text-emerald-300" />}
                        </button>
                        <button
                          onClick={() => setDeleteId(item.id)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10"
                          title="Delete recurring payment"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for adding recurring */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Schedule Recurring Payment">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Broadband Fiber Bill"
            required
          />
          <Input
            label="Amount (₹)"
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="e.g. 799"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Frequency"
              name="frequency"
              value={formData.frequency}
              onChange={handleChange}
              options={['Monthly', 'Yearly', 'Weekly']}
            />
            <Input
              label="Next Payment Date"
              type="date"
              name="nextPayment"
              value={formData.nextPayment}
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-[#6C7A89]/30">
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Payment</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteRecurring(deleteId)}
        title="Delete Recurring Schedule"
        message="Are you sure you want to stop this recurring payment entry?"
      />
    </LayoutWrapper>
  );
};

export default Recurring;
