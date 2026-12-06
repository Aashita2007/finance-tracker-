import React, { useState, useEffect, useRef } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { Camera, User, Mail, RotateCcw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { readImageFileAsDataUrl } from '../../utils/helpers';
import { initialUserData } from '../../data/mockData';

const CURRENCIES = [
  { label: '₹ INR - Indian Rupee', value: '₹' },
  { label: '$ USD - US Dollar', value: '$' },
  { label: '€ EUR - Euro', value: '€' },
  { label: '£ GBP - British Pound', value: '£' }
];

const PLAN_OPTIONS = [
  'Personal Plan',
  'Pro Plan',
  'Family Plan',
  'Student Plan',
  'Business Plan'
];

const EditProfileModal = ({ isOpen, onClose }) => {
  const { user, updateUserProfile } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    plan: 'Personal Plan',
    currency: '₹',
    avatar: ''
  });

  useEffect(() => {
    if (isOpen && user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        plan: user.plan || 'Personal Plan',
        currency: user.currency || '₹',
        avatar: user.avatar || initialUserData.avatar
      });
    }
  }, [isOpen, user]);

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageFileAsDataUrl(file, 2);
      setFormData((prev) => ({ ...prev, avatar: dataUrl }));
      showToast('Photo loaded! Click Save Profile to apply.', 'info');
    } catch (err) {
      showToast(err.message || 'Unable to load image.', 'error');
    } finally {
      e.target.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast('Please enter your name.', 'warning');
      return;
    }
    updateUserProfile({
      name: formData.name.trim(),
      email: formData.email.trim() || user.email,
      plan: formData.plan || 'Personal Plan',
      currency: formData.currency || '₹',
      avatar: formData.avatar || initialUserData.avatar
    });
    showToast('Profile updated successfully!', 'success');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Profile" maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Avatar Picker */}
        <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#161E26] border border-[#6C7A89]/35">
          <div className="relative shrink-0">
            <img
              src={formData.avatar || initialUserData.avatar}
              alt={formData.name || 'Profile'}
              className="w-16 h-16 rounded-full object-cover ring-2 ring-[#6C7A89]"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Change Profile Photo"
              className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-[#202B36] border border-[#FFFFFF]/40 text-[#FFFFFF] hover:bg-[#2A3744] shadow-md cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1 min-w-0 space-y-1.5">
            <p className="text-xs font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent truncate">
              Profile Photo
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                icon={Camera}
                onClick={() => fileInputRef.current?.click()}
              >
                Upload Photo
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                icon={RotateCcw}
                onClick={() => setFormData((prev) => ({ ...prev, avatar: initialUserData.avatar }))}
              >
                Reset
              </Button>
            </div>
            <span className="text-[10px] text-[#6C7A89] block">JPG, PNG, WEBP up to 2MB</span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            className="hidden"
          />
        </div>

        <Input
          label="Full Name"
          icon={User}
          value={formData.name}
          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
          placeholder="Enter your name"
          required
        />

        <Input
          label="Email Address"
          type="email"
          icon={Mail}
          value={formData.email}
          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
          placeholder="name@example.com"
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Select
            label="Plan Label"
            value={formData.plan}
            onChange={(e) => setFormData((prev) => ({ ...prev, plan: e.target.value }))}
            options={PLAN_OPTIONS}
          />
          <Select
            label="Currency"
            value={formData.currency}
            onChange={(e) => setFormData((prev) => ({ ...prev, currency: e.target.value }))}
            options={CURRENCIES}
          />
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save Profile
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditProfileModal;
