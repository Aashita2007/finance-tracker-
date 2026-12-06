import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  TrendingUp,
  PieChart,
  Target,
  BarChart3,
  Repeat,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const features = [
  {
    icon: TrendingUp,
    title: "Expense Tracking",
    description: "Track every expense instantly and understand exactly where your money goes with smart categorizations."
  },
  {
    icon: PieChart,
    title: "Budget Management",
    description: "Create custom monthly budgets per category and receive visual alert notifications before overspending."
  },
  {
    icon: Target,
    title: "Savings Goals",
    description: "Set milestone-driven financial goals, monitor percentage progress, and automate regular contributions."
  },
  {
    icon: BarChart3,
    title: "Financial Analytics",
    description: "Gain deep visual clarity into spending habits through intuitive bar charts, breakdown doughnut graphs, and trendlines."
  },
  {
    icon: Repeat,
    title: "Subscription Tracking",
    description: "Never get surprised by auto-renewals. Track recurring payments and total annual subscription costs in one place."
  },
  {
    icon: Sparkles,
    title: "Smart Insights",
    description: "Receive AI-driven personalized insights, warning alerts, and money-saving recommendations tailored to your behavior."
  }
];

const steps = [
  {
    number: "01",
    title: "Create your account",
    description: "Sign up in seconds and customize your default currency and monthly financial targets."
  },
  {
    number: "02",
    title: "Add income and expenses",
    description: "Log daily transactions or sync recurring salary and bill schedules effortless."
  },
  {
    number: "03",
    title: "Set budgets and savings goals",
    description: "Establish monthly thresholds for food, shopping, and travel, and set target savings milestones."
  },
  {
    number: "04",
    title: "Track your financial progress",
    description: "Watch your wealth grow through dynamic analytics dashboards and real-time smart reports."
  }
];

// Dual-shade gradient across all front-page text (#FFFFFF <-> #6C7A89)
const dualText = "bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent";
const dualTextReverse = "bg-gradient-to-r from-[#6C7A89] via-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent";

const Landing = () => {
  const navigate = useNavigate();
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setCursorOffset({ x: relX * 36, y: relY * 28 });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#161E26] via-[#1C2630] to-[#131A21] font-sans selection:bg-[#6C7A89]/40 selection:text-[#FFFFFF]">
      {/* Landing Navbar */}
      <nav className="sticky top-0 z-50 bg-[#161E26]/90 backdrop-blur-md border-b border-[#6C7A89]/30 px-6 lg:px-16 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <img
            src="./logo.jpg"
            alt="FinTrack Logo"
            className="w-10 h-10 rounded-xl object-cover shadow-md ring-1 ring-[#6C7A89]/60"
          />
          <span className={`font-extrabold text-2xl tracking-tight ${dualText}`}>
            FinTrack
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
          <button type="button" onClick={() => scrollToSection('home')} className={`${dualText} hover:opacity-80 transition-opacity cursor-pointer`}>Home</button>
          <button type="button" onClick={() => scrollToSection('features')} className={`${dualText} hover:opacity-80 transition-opacity cursor-pointer`}>Features</button>
          <button type="button" onClick={() => scrollToSection('how-it-works')} className={`${dualText} hover:opacity-80 transition-opacity cursor-pointer`}>How It Works</button>
          <button type="button" onClick={() => scrollToSection('about')} className={`${dualText} hover:opacity-80 transition-opacity cursor-pointer`}>About</button>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-semibold rounded-xl border border-[#6C7A89]/45 bg-[#202B36]/60 hover:border-[#FFFFFF]/60 transition-all"
          >
            <span className={dualText}>Login</span>
          </Link>
          <Link
            to="/register"
            className="inline-flex items-center justify-center px-4 py-1.5 text-xs font-bold rounded-xl border border-[#FFFFFF]/35 bg-gradient-to-r from-[#2B3947] to-[#6C7A89]/60 hover:border-[#FFFFFF]/70 shadow-sm transition-all"
          >
            <span className={dualText}>Get Started</span>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        onMouseMove={handleHeroMouseMove}
        className="relative overflow-hidden px-6 lg:px-16 pt-12 pb-20 max-w-7xl mx-auto flex flex-col items-center text-center"
      >
        {/* Cursor-reactive ambient gradient graphics */}
        <div
          aria-hidden="true"
          style={{ transform: `translate3d(${cursorOffset.x}px, ${cursorOffset.y}px, 0)` }}
          className="pointer-events-none absolute -top-16 left-10 w-72 h-72 rounded-full bg-gradient-to-tr from-[#6C7A89]/25 to-[#FFFFFF]/10 blur-3xl transition-transform duration-300 ease-out"
        />
        <div
          aria-hidden="true"
          style={{ transform: `translate3d(${-cursorOffset.x * 1.1}px, ${-cursorOffset.y * 1.1}px, 0)` }}
          className="pointer-events-none absolute top-24 right-10 w-80 h-80 rounded-full bg-gradient-to-bl from-[#FFFFFF]/15 to-[#6C7A89]/25 blur-3xl transition-transform duration-300 ease-out"
        />

        <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#202B36]/90 text-xs font-bold mb-6 border border-[#6C7A89]/50 shadow-sm">
          <Sparkles className="w-4 h-4 text-[#FFFFFF]" />
          <span className={dualText}>Next-Generation Personal Finance SaaS Dashboard</span>
        </div>

        <h1 className={`relative z-10 text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl leading-[1.15] pb-2 ${dualText}`}>
          Take Control of Your Money. <br />
          <span className={dualTextReverse}>
            Build a Better Financial Future.
          </span>
        </h1>

        <p className={`relative z-10 mt-6 text-base md:text-lg max-w-2xl font-medium leading-relaxed ${dualText}`}>
          Track your income, expenses, budgets, savings and financial goals in one simple, elegant, and intelligent platform.
        </p>

        <div className="relative z-10 mt-8 flex flex-col sm:flex-row items-center gap-4">
          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-base font-bold rounded-xl border border-[#FFFFFF]/40 bg-gradient-to-r from-[#2A3744] to-[#6C7A89]/60 hover:border-[#FFFFFF]/80 shadow-lg transition-all active:scale-[0.98]"
          >
            <ArrowRight className="w-4 h-4 text-[#FFFFFF]" />
            <span className={dualText}>Get Started Free</span>
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection('features')}
            className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold rounded-xl border border-[#6C7A89]/55 bg-[#1D2630]/80 hover:border-[#FFFFFF]/65 transition-all cursor-pointer active:scale-[0.98]"
          >
            <span className={dualText}>Explore Features</span>
          </button>
        </div>

        {/* Finance Philosophy & Money Saving Thoughts Container */}
        <div className="relative z-10 mt-14 w-full max-w-5xl bg-[#1E2832]/90 rounded-3xl p-3 md:p-6 shadow-2xl border border-[#6C7A89]/35">
          <div className="flex items-center justify-between px-4 pb-4 border-b border-[#6C7A89]/30 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <span className={`font-semibold text-xs tracking-wider uppercase ${dualText}`}>
              Smart Money Mindset
            </span>
            <div className="w-12" />
          </div>

          <div className="p-4 md:p-6 bg-[#161E26] rounded-2xl mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-left border border-[#6C7A89]/25">
            <div className="p-5 bg-[#202B36] rounded-xl shadow-xs border border-[#6C7A89]/30 flex flex-col justify-between gap-3">
              <span className={`text-[10px] font-bold uppercase tracking-wider block ${dualText}`}>Smart Saving Habit</span>
              <p className={`text-sm font-bold leading-relaxed ${dualText}`}>
                "Do not save what is left after spending; spend what is left after saving."
              </p>
              <span className={`text-[11px] font-semibold ${dualText}`}>Pay yourself first every month</span>
            </div>
            <div className="p-5 bg-[#202B36] rounded-xl shadow-xs border border-[#6C7A89]/30 flex flex-col justify-between gap-3">
              <span className={`text-[10px] font-bold uppercase tracking-wider block ${dualText}`}>Mindful Tracking</span>
              <p className={`text-sm font-bold leading-relaxed ${dualText}`}>
                "Every rupee tracked today brings you one step closer to financial freedom."
              </p>
              <span className={`text-[11px] font-semibold ${dualText}`}>Small daily clarity builds lasting wealth</span>
            </div>
            <div className="p-5 bg-[#202B36] rounded-xl shadow-xs border border-[#6C7A89]/30 flex flex-col justify-between gap-3">
              <span className={`text-[10px] font-bold uppercase tracking-wider block ${dualText}`}>Purposeful Budgeting</span>
              <p className={`text-sm font-bold leading-relaxed ${dualText}`}>
                "A budget isn't about limits — it's about making room for your biggest goals."
              </p>
              <span className={`text-[11px] font-semibold ${dualText}`}>Plan ahead, split fairly, stress less</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-[#18212A] border-y border-[#6C7A89]/25 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className={`text-3xl md:text-4xl font-extrabold pb-1 ${dualText}`}>
              Everything You Need to Master Your Finances
            </h2>
            <p className={`mt-3 text-sm font-medium ${dualText}`}>
              Built with precision for modern individuals seeking financial clarity and growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#202B36]/80 border border-[#6C7A89]/30 hover:border-[#FFFFFF]/45 hover:shadow-lg transition-all group cursor-default"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#6C7A89]/20 text-[#FFFFFF] flex items-center justify-center mb-5 border border-[#6C7A89]/40 group-hover:bg-[#6C7A89]/40 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className={`text-lg font-bold mb-2 ${dualText}`}>{feat.title}</h3>
                  <p className={`text-xs leading-relaxed ${dualText}`}>{feat.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className={`text-3xl md:text-4xl font-extrabold pb-1 ${dualText}`}>
            How FinTrack Works
          </h2>
          <p className={`mt-3 text-sm font-medium ${dualText}`}>
            Start managing your wealth in four straightforward steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-[#202B36]/80 border border-[#6C7A89]/30 shadow-xs relative">
              <span className={`text-3xl font-black mb-4 block ${dualText}`}>{st.number}</span>
              <h4 className={`text-base font-bold mb-2 ${dualText}`}>{st.title}</h4>
              <p className={`text-xs leading-relaxed ${dualText}`}>{st.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-[#1C2630] via-[#222E3A] to-[#161E26] px-6 lg:px-16 border-t border-[#6C7A89]/25">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex p-3 rounded-2xl bg-[#202B36] text-[#FFFFFF] mb-2 shadow-sm border border-[#6C7A89]/45">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className={`text-3xl md:text-5xl font-extrabold pb-1 ${dualText}`}>
            Empowering Your Journey to Financial Freedom
          </h2>
          <p className={`text-sm md:text-base max-w-2xl mx-auto leading-relaxed ${dualText}`}>
            FinTrack combines aesthetic SaaS design with intelligent tracking analytics. Experience complete visibility into budgets, debts, savings, and investments without complexity.
          </p>
          <div className="pt-4">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-base font-bold rounded-xl border border-[#FFFFFF]/40 bg-gradient-to-r from-[#2A3744] to-[#6C7A89]/60 hover:border-[#FFFFFF]/80 shadow-lg transition-all"
            >
              <ArrowRight className="w-4 h-4 text-[#FFFFFF]" />
              <span className={dualText}>Join FinTrack Today</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-[#6C7A89]/25 bg-[#131A21] text-center text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="./logo.jpg" alt="FinTrack Logo" className="w-7 h-7 rounded-lg object-cover shadow-xs ring-1 ring-[#6C7A89]/50" />
            <span className={`font-bold text-sm ${dualText}`}>FinTrack</span>
          </div>
          <p className={dualText}>© 2026 FinTrack Inc. All rights reserved. Personal Finance Tracker UI.</p>
          <div className="flex gap-4">
            <button type="button" onClick={() => scrollToSection('about')} className={`${dualText} hover:opacity-80 cursor-pointer`}>Privacy Policy</button>
            <button type="button" onClick={() => scrollToSection('about')} className={`${dualText} hover:opacity-80 cursor-pointer`}>Terms of Service</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
