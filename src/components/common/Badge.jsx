import React from 'react';

const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: "bg-[#6C7A89]/25 text-[#FFFFFF] border border-[#6C7A89]/40",
    sage: "bg-[#6C7A89]/25 text-[#FFFFFF] border border-[#6C7A89]/45 font-medium",
    blue: "bg-[#2A3744] text-[#E2E8F0] border border-[#6C7A89]/40 font-medium",
    success: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-medium",
    warning: "bg-amber-500/15 text-amber-300 border border-amber-500/30 font-medium",
    danger: "bg-rose-500/15 text-rose-300 border border-rose-500/30 font-medium",
    charcoal: "bg-[#161E26] text-[#FFFFFF] border border-[#6C7A89]/40"
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
