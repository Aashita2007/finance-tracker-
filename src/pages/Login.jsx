import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck, Lock, Mail, ArrowRight, Loader2 } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('aashita@example.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in both email and password.');
      return;
    }

    setLoading(true);

    // Simulate login delay
    setTimeout(() => {
      setLoading(false);
      login(email, password);
      showToast('Welcome back to FinTrack!', 'success');
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-b from-[#161E26] via-[#1C2630] to-[#131A21] text-[#FFFFFF]">
      {/* Left Branding Showcase (Hidden on Mobile) */}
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
          <div className="p-3 rounded-2xl bg-[#161E26] text-[#FFFFFF] w-fit shadow-sm border border-[#6C7A89]/45">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-4xl font-extrabold leading-tight bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Intelligent Wealth Management at Your Fingertips.
          </h2>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Join thousands of users organizing their personal finances, budgets, savings goals, and smart reports in one seamless dashboard.
          </p>

          <div className="p-4 bg-[#161E26]/80 backdrop-blur-md rounded-2xl border border-[#6C7A89]/35 text-xs space-y-2 shadow-sm">
            <p className="italic text-[#E2E8F0]">"FinTrack gave me absolute clarity on my monthly savings rate within minutes."</p>
            <span className="block font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">— Verified SaaS User</span>
          </div>
        </div>

        <p className="text-xs text-[#6C7A89] z-10">© 2026 FinTrack Inc. Secure Portal.</p>

        {/* Decorative Circle */}
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-[#6C7A89]/20 blur-3xl pointer-events-none" />
      </div>

      {/* Right Form Section */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md bg-[#202B36] rounded-3xl p-8 shadow-2xl border border-[#6C7A89]/35 animate-fade-in">
          <div className="mb-8 text-center sm:text-left">
            <Link to="/" className="lg:hidden inline-flex items-center gap-2 mb-4">
              <img src="./logo.jpg" alt="FinTrack Logo" className="w-8 h-8 rounded-lg object-cover ring-1 ring-[#6C7A89]/50" />
              <span className="font-extrabold text-xl bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">FinTrack</span>
            </Link>
            <h2 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">Welcome Back</h2>
            <p className="text-xs text-[#6C7A89] mt-1 font-medium">Please enter your credentials to access your dashboard.</p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-semibold text-rose-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              icon={Mail}
              required
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              icon={Lock}
              endIcon={showPassword ? EyeOff : Eye}
              onEndIconClick={() => setShowPassword(!showPassword)}
              required
            />

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded text-[#6C7A89] focus:ring-[#6C7A89] w-4 h-4 accent-[#6C7A89]"
                />
                <span className="text-[#E2E8F0] font-medium">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => showToast('Password reset link feature is simulated in demo mode.', 'info')}
                className="font-bold text-[#6C7A89] hover:text-[#FFFFFF] cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={loading}
              className="mt-2"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Logging in...
                </span>
              ) : (
                'Login'
              )}
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-[#6C7A89]/30 text-center text-xs text-[#6C7A89]">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-[#FFFFFF] hover:underline">
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
