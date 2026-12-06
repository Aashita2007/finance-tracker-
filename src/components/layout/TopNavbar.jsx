import React, { useState } from 'react';
import { Search, Sun, Moon, Calendar, Menu, Pencil } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useFinance } from '../../context/FinanceContext';
import NotificationDropdown from '../common/NotificationDropdown';
import EditProfileModal from './EditProfileModal';

const TopNavbar = ({ onOpenMobileMenu, sidebarCollapsed }) => {
  const { darkMode, toggleTheme } = useTheme();
  const { user } = useAuth();
  const { selectedMonth, setSelectedMonth, availableMonths } = useFinance();
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  return (
    <>
      <header
        className={`fixed top-0 right-0 h-16 bg-[#161E26]/90 backdrop-blur-md border-b border-[#6C7A89]/30 z-30 transition-all duration-300 flex items-center justify-between px-4 md:px-8 ${
          sidebarCollapsed ? 'md:left-20' : 'md:left-64'
        } left-0`}
      >
        {/* Left side: Hamburger (mobile) + Search Bar */}
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <button
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-xl text-[#FFFFFF] hover:bg-[#6C7A89]/20"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="relative w-full hidden sm:block">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6C7A89]" />
            <input
              type="text"
              placeholder="Search transactions, budgets, insights..."
              className="w-full py-2 pl-10 pr-4 text-xs md:text-sm rounded-xl border border-[#6C7A89]/35 bg-[#202B36] text-[#FFFFFF] placeholder-[#6C7A89] focus:outline-none focus:ring-1 focus:ring-[#6C7A89] focus:border-[#FFFFFF]/50"
            />
          </div>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-3">
          {/* Dynamic Month Selector (Jan 2026 -> Current Month & auto-updates) */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#6C7A89]/35 bg-[#202B36] text-xs font-semibold text-[#FFFFFF]">
            <Calendar className="w-4 h-4 text-[#6C7A89]" />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              aria-label="Select Month"
              className="bg-transparent border-none focus:outline-none cursor-pointer text-xs font-semibold text-[#FFFFFF]"
            >
              {availableMonths.map((monthLabel) => (
                <option key={monthLabel} value={monthLabel} className="bg-[#161E26] text-[#FFFFFF]">
                  {monthLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-[#FFFFFF] hover:bg-[#6C7A89]/20 transition-colors cursor-pointer"
            title={darkMode ? "Switch to Steel Slate Mode" : "Switch to Deep Charcoal Mode"}
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-300" /> : <Moon className="w-5 h-5 text-[#CBD5E1]" />}
          </button>

          {/* Notifications */}
          <NotificationDropdown />

          {/* Clickable User Profile (Manually Editable) */}
          <button
            type="button"
            onClick={() => setProfileModalOpen(true)}
            title="Click to edit profile & photo"
            className="group flex items-center gap-2.5 pl-2.5 pr-2 py-1 rounded-xl border-l border-[#6C7A89]/30 hover:bg-[#202B36] transition-colors cursor-pointer text-left"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-[#6C7A89] group-hover:ring-[#FFFFFF]/70 transition-all"
            />
            <div className="hidden md:flex flex-col">
              <span className="text-xs font-bold leading-tight bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent flex items-center gap-1">
                {user.name}
                <Pencil className="w-3 h-3 text-[#6C7A89] group-hover:text-[#FFFFFF] transition-colors" />
              </span>
              <span className="text-[10px] text-[#6C7A89]">
                {user.plan || 'Personal Plan'}
              </span>
            </div>
          </button>
        </div>
      </header>

      <EditProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
      />
    </>
  );
};

export default TopNavbar;
