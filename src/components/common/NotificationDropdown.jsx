import React, { useState, useRef, useEffect } from 'react';
import { Bell, CheckCheck, Trash2 } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, clearAllNotifications } = useFinance();
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl text-[#FFFFFF] hover:bg-[#6C7A89]/20 transition-colors cursor-pointer"
        title="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 md:w-96 bg-[#202B36] rounded-2xl shadow-2xl border border-[#6C7A89]/40 z-50 overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#6C7A89]/30 bg-[#18212A]">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
                Notifications
              </h4>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-semibold bg-[#2A3744] text-[#FFFFFF] border border-[#6C7A89]/50 rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              {notifications.length > 0 && (
                <>
                  <button
                    onClick={markAllNotificationsAsRead}
                    className="p-1 text-xs text-[#6C7A89] hover:text-[#FFFFFF] flex items-center gap-1"
                    title="Mark all as read"
                  >
                    <CheckCheck className="w-4 h-4" />
                  </button>
                  <button
                    onClick={clearAllNotifications}
                    className="p-1 text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1"
                    title="Clear all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* List */}
          <div className="max-h-80 overflow-y-auto divide-y divide-[#6C7A89]/25">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#6C7A89]">
                No notifications right now.
              </div>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.id}
                  onClick={() => markNotificationAsRead(item.id)}
                  className={`p-3.5 flex items-start gap-3 cursor-pointer transition-colors ${
                    !item.read ? 'bg-[#6C7A89]/20 font-medium' : 'hover:bg-[#18212A]'
                  }`}
                >
                  <span className="text-base shrink-0">
                    {item.type === 'warning' ? '🔔' : item.type === 'success' ? '🎯' : '🔔'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#FFFFFF] leading-snug">{item.message}</p>
                    <span className="text-[10px] text-[#6C7A89] mt-1 block">{item.timestamp}</span>
                  </div>
                  {!item.read && (
                    <span className="w-2 h-2 rounded-full bg-[#FFFFFF] shrink-0 mt-1" />
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
