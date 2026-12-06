import React, { useState } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { PlusCircle, Tv, Music, Film, Cloud, Dumbbell, Calendar, Trash2, CreditCard } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate } from '../utils/formatters';

const iconMap = {
  Tv: Tv,
  Music: Music,
  Film: Film,
  Cloud: Cloud,
  Dumbbell: Dumbbell
};

const Subscriptions = () => {
  const { subscriptions, addSubscription, deleteSubscription } = useFinance();

  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    cost: '',
    cycle: 'monthly',
    renewalDate: '2026-09-30',
    category: 'Entertainment'
  });

  const monthlyTotal = subscriptions.reduce((sum, item) => {
    return sum + (item.cycle === 'yearly' ? Math.round(item.cost / 12) : item.cost);
  }, 0);

  const yearlyTotal = monthlyTotal * 12;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.cost) return;

    addSubscription(formData);
    setFormData({
      name: '',
      cost: '',
      cycle: 'monthly',
      renewalDate: '2026-09-30',
      category: 'Entertainment'
    });
    setModalOpen(false);
  };

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Subscription Tracker
          </h1>
          <p className="text-xs text-[#94A3B8]">Monitor active SaaS, media & digital services</p>
        </div>
        <Button variant="primary" icon={PlusCircle} onClick={() => setModalOpen(true)}>
          Add Subscription
        </Button>
      </div>

      {/* Summary Header Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="fin-card p-6 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-[#202B36] text-[#FFFFFF] border border-[#6C7A89]/45 text-[#CBD5E1]">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#94A3B8] uppercase">Monthly Subscription Cost</span>
            <h3 className="text-3xl font-black text-[#FFFFFF] mt-1">
              {formatCurrency(monthlyTotal)} <span className="text-xs font-normal text-[#94A3B8]">/ month</span>
            </h3>
          </div>
        </div>

        <div className="fin-card p-6 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-[#6C7A89]/25 text-[#FFFFFF] border border-[#6C7A89]/40">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#94A3B8] uppercase">Projected Yearly Cost</span>
            <h3 className="text-3xl font-black text-[#FFFFFF] mt-1">
              {formatCurrency(yearlyTotal)} <span className="text-xs font-normal text-[#94A3B8]">/ year</span>
            </h3>
          </div>
        </div>
      </div>

      {/* Subscription Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {subscriptions.map((sub) => {
          const IconComp = iconMap[sub.icon] || CreditCard;

          return (
            <div
              key={sub.id}
              className="fin-card fin-card-hover p-6 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-[#6C7A89]/25 text-[#FFFFFF] border border-[#6C7A89]/40">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">{sub.name}</h3>
                      <span className="text-xs text-[#94A3B8] capitalize">{sub.category}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setDeleteId(sub.id)}
                    className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-lg"
                    title="Cancel subscription"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="my-3">
                  <span className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
                    {formatCurrency(sub.cost)}
                  </span>
                  <span className="text-xs text-[#94A3B8]"> / {sub.cycle}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#6C7A89]/30 flex items-center justify-between text-xs">
                <span className="text-[#94A3B8]">Renews:</span>
                <span className="font-bold text-[#FFFFFF]">{formatDate(sub.renewalDate)}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Subscription Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add New Subscription" maxWidth="max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Service Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Disney+ Hotstar"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Price Cost (₹)"
              type="number"
              name="cost"
              value={formData.cost}
              onChange={handleChange}
              placeholder="e.g. 299"
              required
            />
            <Select
              label="Billing Cycle"
              name="cycle"
              value={formData.cycle}
              onChange={handleChange}
              options={[{ label: 'Monthly', value: 'monthly' }, { label: 'Yearly', value: 'yearly' }]}
            />
          </div>
          <Input
            label="Next Renewal Date"
            type="date"
            name="renewalDate"
            value={formData.renewalDate}
            onChange={handleChange}
            required
          />
          <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-[#6C7A89]/30">
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Subscription</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteSubscription(deleteId)}
        title="Remove Subscription"
        message="Are you sure you want to remove this active subscription tracking record?"
      />
    </LayoutWrapper>
  );
};

export default Subscriptions;
