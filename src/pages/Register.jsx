import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, User, Mail, Lock, DollarSign, Loader2, CheckCircle2 } from 'lucide-react';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const currencies = [
  { label: '₹ INR - Indian Rupee', value: '₹' },
  { label: '$ USD - US Dollar', value: '$' },
  { label: '€ EUR - Euro', value: '€' },
  { label: '£ GBP - British Pound', value: '£' }
];

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    currency: '₹',
    monthlyIncome: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const calculatePasswordStrength = (pass) => {
    if (!pass) return { label: 'Empty', percent: 0, color: 'bg-gray-200' };
    let score = 0;
    if (pass.length >= 6) score += 25;
    if (pass.length >= 10) score += 25;
    if (/[A-Z]/.test(pass)) score += 25;
    if (/[0-9!@#$%^&*]/.test(pass)) score += 25;

    if (score <= 25) return { label: 'Weak', percent: 25, color: 'bg-rose-500' };
    if (score <= 50) return { label: 'Fair', percent: 50, color: 'bg-amber-500' };
    if (score <= 75) return { label: 'Good', percent: 75, color: 'bg-[#94A3B8]' };
    return { label: 'Strong', percent: 100, color: 'bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89]' };
  };

  const strength = calculatePasswordStrength(formData.password);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      register(formData);
      showToast('Account created successfully!', 'success');
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-b from-[#161E26] via-[#1C2630] to-[#131A21] text-[#FFFFFF]">
      {/* Left Showcase */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-[#18212A] via-[#202B36] to-[#161E26] text-[#FFFFFF] p-12 flex-col justify-between relative overflow-hidden border-r border-[#6C7A89]/30">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <img
            src="./logo.jpg"
            alt="FinTrack Logo"
            className="w-10 h-10 rounded-xl object-cover shadow-md ring-1 ring-[#6C7A89]/60"
          />
          <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            FinTrack
          </span>
        </div>

        <div className="max-w-md z-10 space-y-6">
          <h2 className="text-4xl font-extrabold leading-tight bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Start Your Journey to Financial Control Today.
          </h2>
          <div className="space-y-3 text-xs text-[#CBD5E1]">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#FFFFFF]" />
              <span>Real-time budget limit notifications & alerts</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#FFFFFF]" />
              <span>Visual analytics & cashflow breakdown charts</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#FFFFFF]" />
              <span>FinTrack AI automated financial assistant</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#6C7A89] z-10">© 2026 FinTrack Inc.</p>
      </div>

      {/* Right Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 overflow-y-auto">
        <div className="w-full max-w-md bg-[#202B36] rounded-3xl p-8 shadow-2xl border border-[#6C7A89]/35 animate-fade-in my-auto">
          <div className="mb-6 text-center sm:text-left">
            <h2 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">Create Your Account</h2>
            <p className="text-xs text-[#6C7A89] mt-1 font-medium">Set up your profile to start tracking your finances.</p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-semibold text-rose-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <Input
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. Aashita"
              icon={User}
              required
            />

            <Input
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              icon={Mail}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Select
                label="Preferred Currency"
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                options={currencies}
              />
              <Input
                label="Monthly Income Target (Optional)"
                type="number"
                name="monthlyIncome"
                value={formData.monthlyIncome}
                onChange={handleChange}
                placeholder="0"
              />
            </div>

            <p className="text-[11px] text-[#CBD5E1] bg-[#161E26] border border-[#6C7A89]/35 rounded-xl px-3 py-2">
              New accounts start with a <strong>0 balance</strong> so you can add your own income and expenses from scratch.
            </p>

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              icon={Lock}
              endIcon={showPassword ? EyeOff : Eye}
              onEndIconClick={() => setShowPassword(!showPassword)}
              required
            />

            {/* Password strength meter */}
            {formData.password && (
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] font-bold text-[#64748B]">
                  <span>Strength:</span>
                  <span className="capitalize">{strength.label}</span>
                </div>
                <div className="w-full bg-[#161E26] border border-[#6C7A89]/25 h-1.5 rounded-full overflow-hidden">
                  <div className={`h-full ${strength.color} transition-all duration-300`} style={{ width: `${strength.percent}%` }} />
                </div>
              </div>
            )}

            <Input
              label="Confirm Password"
              type={showPassword ? 'text' : 'password'}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              icon={Lock}
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={loading}
              className="mt-3"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Creating Account...
                </span>
              ) : (
                'Create Account'
              )}
            </Button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#6C7A89]/30 text-center text-xs text-[#6C7A89]">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#FFFFFF] hover:underline">
              Log in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
