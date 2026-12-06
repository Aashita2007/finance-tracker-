import React, { useState, useEffect, useRef } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { User, Sun, Moon, Bell, ShieldCheck, Download, Trash2, CheckCircle2, RotateCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { useFinance } from '../context/FinanceContext';
import { readImageFileAsDataUrl } from '../utils/helpers';

const currencies = [
  { label: '₹ INR - Indian Rupee', value: '₹' },
  { label: '$ USD - US Dollar', value: '$' },
  { label: '€ EUR - Euro', value: '€' }
];

const Settings = () => {
  const { user, updateUserProfile } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const {
    transactions,
    budgets,
    goals,
    recurring,
    subscriptions,
    loans,
    splitGroups,
    splitExpenses,
    eraseAllData,
    restoreDemoData
  } = useFinance();

  const [activeTab, setActiveTab] = useState('profile');
  const [confirmEraseOpen, setConfirmEraseOpen] = useState(false);
  const [confirmDemoOpen, setConfirmDemoOpen] = useState(false);
  const avatarInputRef = useRef(null);

  // Profile Form
  const [profileData, setProfileData] = useState({
    name: user.name,
    email: user.email,
    plan: user.plan || 'Personal Plan',
    currency: user.currency,
    monthlyIncome: user.monthlyIncome,
    avatar: user.avatar
  });

  useEffect(() => {
    setProfileData({
      name: user.name,
      email: user.email,
      plan: user.plan || 'Personal Plan',
      currency: user.currency,
      monthlyIncome: user.monthlyIncome,
      avatar: user.avatar
    });
  }, [user]);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageFileAsDataUrl(file, 2);
      setProfileData((prev) => ({ ...prev, avatar: dataUrl }));
      updateUserProfile({ avatar: dataUrl });
      showToast('Profile picture updated!', 'success');
    } catch (err) {
      showToast(err.message || 'Could not update picture.', 'error');
    } finally {
      e.target.value = '';
    }
  };

  const handleExportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      user,
      transactions,
      budgets,
      goals,
      recurring,
      subscriptions,
      loans,
      splitGroups,
      splitExpenses
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fintrack-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Data backup downloaded!', 'success');
  };

  // Notification Toggles
  const [notifState, setNotifState] = useState({
    budgetAlerts: true,
    subReminders: true,
    monthlyReports: true,
    smartInsights: true
  });

  // Security Form
  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactor: false
  });

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateUserProfile(profileData);
    showToast('Profile settings saved!', 'success');
  };

  const handleSecuritySave = (e) => {
    e.preventDefault();
    showToast('Password updated successfully!', 'success');
    setSecurityData(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'appearance', label: 'Appearance', icon: Sun },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: ShieldCheck },
    { id: 'data', label: 'Data Management', icon: Download }
  ];

  return (
    <LayoutWrapper>
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
          Settings & Preferences
        </h1>
        <p className="text-xs text-[#94A3B8]">Manage your account details, security, and visual themes</p>
      </div>

      {/* Tabs Layout */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 fin-card p-3 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 flex flex-row md:flex-col gap-1 overflow-x-auto shrink-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all whitespace-nowrap w-full text-left ${
                  isActive
                    ? 'bg-gradient-to-r from-[#2A3744] to-[#6C7A89]/70 text-[#FFFFFF] border border-[#FFFFFF]/35 shadow-sm'
                    : 'text-[#94A3B8] hover:bg-[#18212A] hover:text-[#FFFFFF]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panel */}
        <div className="flex-1 fin-card p-6 md:p-8 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30">
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <form onSubmit={handleProfileSave} className="space-y-6">
              <h3 className="text-lg font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">Public Profile</h3>

              <div className="flex items-center gap-4 pb-4 border-b border-[#6C7A89]/30">
                <img
                  src={profileData.avatar || user.avatar}
                  alt={user.name}
                  className="w-16 h-16 rounded-full object-cover ring-4 ring-[#6C7A89]"
                />
                <div>
                  <Button type="button" variant="outline" size="sm" onClick={() => avatarInputRef.current?.click()}>
                    Change Picture
                  </Button>
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                  <span className="text-[10px] text-[#94A3B8] block mt-1">JPG, PNG up to 2MB</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  value={profileData.name}
                  onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Preferred Currency"
                  value={profileData.currency}
                  onChange={(e) => setProfileData(prev => ({ ...prev, currency: e.target.value }))}
                  options={currencies}
                />
                <Input
                  label="Monthly Income Target (₹)"
                  type="number"
                  value={profileData.monthlyIncome}
                  onChange={(e) => setProfileData(prev => ({ ...prev, monthlyIncome: Number(e.target.value) }))}
                  required
                />
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="submit" variant="primary">Save Changes</Button>
              </div>
            </form>
          )}

          {/* APPEARANCE TAB */}
          {activeTab === 'appearance' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">Appearance Settings</h3>
              <p className="text-xs text-[#94A3B8]">Choose your preferred theme mode for FinTrack UI.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div
                  onClick={() => darkMode && toggleTheme()}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                    !darkMode
                      ? 'border-[#FFFFFF]/60 bg-[#6C7A89]/15 ring-2 ring-[#6C7A89]'
                      : 'border-[#6C7A89]/30 bg-[#18212A]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <Sun className="w-6 h-6 text-amber-500" />
                    {!darkMode && <CheckCircle2 className="w-5 h-5 text-[#FFFFFF]" />}
                  </div>
                  <h4 className="text-sm font-bold text-[#FFFFFF]">Light Mode</h4>
                  <p className="text-xs text-[#94A3B8] mt-1">Warm cream background with soft sage green accents.</p>
                </div>

                <div
                  onClick={() => !darkMode && toggleTheme()}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                    darkMode
                      ? 'border-[#FFFFFF]/60 bg-[#6C7A89]/15 ring-2 ring-[#6C7A89]'
                      : 'border-[#6C7A89]/30 bg-[#18212A]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <Moon className="w-6 h-6 text-indigo-400" />
                    {darkMode && <CheckCircle2 className="w-5 h-5 text-[#FFFFFF]" />}
                  </div>
                  <h4 className="text-sm font-bold text-[#FFFFFF]">Dark Mode</h4>
                  <p className="text-xs text-[#94A3B8] mt-1">Sleek slate charcoal background with high contrast readability.</p>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">Notification Preferences</h3>
              <div className="divide-y divide-[#6C7A89]/25">
                {[
                  { id: 'budgetAlerts', title: 'Budget Limit Warnings', desc: 'Receive notifications when category spending exceeds 80% limit.' },
                  { id: 'subReminders', title: 'Subscription Renewals', desc: 'Alerts 24 hours prior to recurring subscription charges.' },
                  { id: 'monthlyReports', title: 'Monthly Financial Summary', desc: 'Get automated monthly cashflow report previews.' },
                  { id: 'smartInsights', title: 'Smart AI Insights', desc: 'Real-time behavioral savings tips and anomaly alerts.' }
                ].map((item) => (
                  <div key={item.id} className="py-4 flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-[#FFFFFF]">{item.title}</h4>
                      <p className="text-xs text-[#94A3B8]">{item.desc}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifState[item.id]}
                      onChange={(e) => {
                        setNotifState(prev => ({ ...prev, [item.id]: e.target.checked }));
                        showToast('Notification preference updated!', 'info');
                      }}
                      className="w-5 h-5 accent-[#6C7A89] cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECURITY TAB */}
          {activeTab === 'security' && (
            <form onSubmit={handleSecuritySave} className="space-y-6">
              <h3 className="text-lg font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">Security & Authentication</h3>

              <div className="space-y-4 max-w-md">
                <Input
                  label="Current Password"
                  type="password"
                  value={securityData.currentPassword}
                  onChange={(e) => setSecurityData(prev => ({ ...prev, currentPassword: e.target.value }))}
                  placeholder="••••••••"
                  required
                />
                <Input
                  label="New Password"
                  type="password"
                  value={securityData.newPassword}
                  onChange={(e) => setSecurityData(prev => ({ ...prev, newPassword: e.target.value }))}
                  placeholder="••••••••"
                  required
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  value={securityData.confirmPassword}
                  onChange={(e) => setSecurityData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  placeholder="••••••••"
                  required
                />
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="submit" variant="primary">Update Password</Button>
              </div>
            </form>
          )}

          {/* DATA TAB */}
          {activeTab === 'data' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">Data Management</h3>
              <div className="p-4 rounded-xl border border-[#6C7A89]/30 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-[#FFFFFF]">Export Backup Data</h4>
                  <p className="text-xs text-[#94A3B8]">Download full JSON backup of your transactions and budgets.</p>
                </div>
                <Button variant="outline" size="sm" icon={Download} onClick={handleExportBackup}>
                  Export JSON
                </Button>
              </div>

              <div className="p-4 rounded-xl border border-[#6C7A89]/30 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-[#FFFFFF]">Load Sample Demo Data</h4>
                  <p className="text-xs text-[#94A3B8]">Populate sample transactions, budgets, and goals for previewing.</p>
                </div>
                <Button variant="outline" size="sm" icon={RotateCcw} onClick={() => setConfirmDemoOpen(true)}>
                  Load Demo
                </Button>
              </div>

              <div className="p-4 rounded-xl border border-rose-500/30 bg-rose-500/10 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-rose-300">Erase All Data (Reset to 0)</h4>
                  <p className="text-xs text-rose-300/80">Permanently wipe all financial records and reset balance to zero.</p>
                </div>
                <Button variant="danger" size="sm" icon={Trash2} onClick={() => setConfirmEraseOpen(true)}>
                  Erase Data
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmEraseOpen}
        onClose={() => setConfirmEraseOpen(false)}
        onConfirm={eraseAllData}
        title="Erase All Financial Data"
        message="Are you sure you want to permanently erase all transactions, budgets, goals, loans, and split bills and reset your balance to 0?"
        confirmText="Erase All Data"
      />

      <ConfirmDialog
        isOpen={confirmDemoOpen}
        onClose={() => setConfirmDemoOpen(false)}
        onConfirm={restoreDemoData}
        title="Load Sample Demo Data"
        message="This will replace your current records with sample FinTrack demo data. Continue?"
        confirmText="Load Demo"
        confirmVariant="primary"
      />
    </LayoutWrapper>
  );
};

export default Settings;
