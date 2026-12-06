import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children, maxWidth = 'max-w-md' }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0B1015]/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className={`relative w-full ${maxWidth} bg-[#202B36] rounded-2xl shadow-2xl border border-[#6C7A89]/40 z-10 overflow-hidden animate-fade-in`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#6C7A89]/30 bg-[#18212A]">
          <h3 className="text-lg font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">{title}</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#6C7A89] hover:text-[#FFFFFF] hover:bg-[#6C7A89]/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[80vh] overflow-y-auto text-[#E2E8F0]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
