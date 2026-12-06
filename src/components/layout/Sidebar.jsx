import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  Receipt,
  PieChart,
  Target,
  Repeat,
  CreditCard,
  Building2,
  Users,
  BarChart3,
  FileText,
  Bot,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Income', path: '/income', icon: TrendingUp },
  { name: 'Expenses', path: '/expenses', icon: TrendingDown },
  { name: 'Transactions', path: '/transactions', icon: Receipt },
  { name: 'Budgets', path: '/budgets', icon: PieChart },
  { name: 'Savings Goals', path: '/goals', icon: Target },
  { name: 'Split Bills', path: '/split-bills', icon: Users, badge: 'New' },
  { name: 'Recurring', path: '/recurring', icon: Repeat },
  { name: 'Subscriptions', path: '/subscriptions', icon: CreditCard },
  { name: 'Loans & Debt', path: '/loans', icon: Building2 },
  { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  { name: 'Reports', path: '/reports', icon: FileText },
  { name: 'AI Assistant', path: '/ai-assistant', icon: Bot, badge: 'AI' },
  { name: 'Settings', path: '/settings', icon: Settings }
];

const dualText = 'bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent';

const Sidebar = ({ collapsed, setCollapsed }) => {
  const { logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully!', 'info');
    navigate('/login');
  };

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-[#161E26] text-[#FFFFFF] transition-all duration-300 z-40 flex flex-col justify-between border-r border-[#6C7A89]/30 shadow-xl ${
        collapsed ? 'w-20' : 'w-64'
      } hidden md:flex`}
    >
      {/* Brand Header */}
      <div>
        <div className="flex items-center justify-between px-5 h-16 border-b border-[#6C7A89]/30">
          {!collapsed ? (
            <div className="flex items-center gap-2.5">
              <img
                src="./logo.jpg"
                alt="FinTrack Logo"
                className="w-9 h-9 rounded-xl object-cover shadow-md ring-1 ring-[#6C7A89]/60"
              />
              <span className={`font-bold text-xl tracking-tight ${dualText}`}>
                FinTrack
              </span>
            </div>
          ) : (
            <img
              src="./logo.jpg"
              alt="FinTrack Logo"
              className="w-9 h-9 rounded-xl object-cover shadow-md ring-1 ring-[#6C7A89]/60 mx-auto"
            />
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-[#6C7A89] hover:bg-[#202B36] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 flex flex-col gap-1 overflow-y-auto max-h-[calc(100vh-140px)]">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#2A3744] to-[#6C7A89]/55 text-[#FFFFFF] border border-[#FFFFFF]/30 font-bold shadow-sm'
                      : 'text-[#94A3B8] hover:bg-[#202B36] hover:text-[#FFFFFF]'
                  } ${collapsed ? 'justify-center px-0' : ''}`
                }
                title={collapsed ? item.name : ''}
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-[#FFFFFF]' : 'text-[#6C7A89]'}`} />
                    {!collapsed && (
                      <span className={`flex-1 truncate ${isActive ? dualText : ''}`}>{item.name}</span>
                    )}
                    {!collapsed && item.badge && (
                      <span className="px-2 py-0.5 text-[10px] font-extrabold bg-[#202B36] text-[#FFFFFF] border border-[#6C7A89]/50 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer / Logout */}
      <div className="p-3 border-t border-[#6C7A89]/30">
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/15 transition-colors cursor-pointer ${
            collapsed ? 'justify-center px-0' : ''
          }`}
          title={collapsed ? "Logout" : ""}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
