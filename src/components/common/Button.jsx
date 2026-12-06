import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  onClick,
  type = 'button',
  icon: Icon,
  className = '',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-[0.98]";

  const variants = {
    primary: "bg-gradient-to-r from-[#2A3744] to-[#6C7A89]/70 hover:border-[#FFFFFF]/80 border border-[#FFFFFF]/35 text-[#FFFFFF] font-semibold shadow-md",
    secondary: "bg-[#202B36] hover:bg-[#2B3947] text-[#FFFFFF] border border-[#6C7A89]/55 font-semibold shadow-sm",
    outline: "border border-[#6C7A89]/55 bg-[#1D2630]/80 hover:border-[#FFFFFF]/65 text-[#FFFFFF]",
    ghost: "text-[#E2E8F0] hover:bg-[#6C7A89]/25 hover:text-[#FFFFFF]",
    danger: "bg-rose-600/90 hover:bg-rose-600 text-white border border-rose-400/40 font-semibold shadow-sm",
    dark: "bg-[#161E26] hover:bg-[#24303C] text-[#FFFFFF] border border-[#6C7A89]/45 font-semibold shadow-sm"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
    lg: "px-5 py-2.5 text-base gap-2.5"
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {Icon && <Icon className="w-4 h-4 shrink-0 text-[#FFFFFF]" />}
      <span className="bg-gradient-to-r from-[#FFFFFF] to-[#CBD5E1] bg-clip-text text-transparent">
        {children}
      </span>
    </button>
  );
};

export default Button;
