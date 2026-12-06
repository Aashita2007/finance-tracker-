import React from 'react';

const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  error,
  icon: Icon,
  endIcon: EndIcon,
  onEndIconClick,
  required = false,
  className = '',
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
          {label} {required && <span className="text-rose-400">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3 text-[#6C7A89] pointer-events-none">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`w-full py-2.5 px-3 text-sm rounded-xl border transition-all bg-[#161E26] text-[#FFFFFF] placeholder-[#6C7A89] ${
            Icon ? 'pl-9' : ''
          } ${EndIcon ? 'pr-9' : ''} ${
            error
              ? 'border-rose-500 focus:ring-1 focus:ring-rose-500'
              : 'border-[#6C7A89]/40 focus:border-[#FFFFFF]/70 focus:ring-1 focus:ring-[#6C7A89]'
          }`}
          {...props}
        />
        {EndIcon && (
          <button
            type="button"
            onClick={onEndIconClick}
            className="absolute right-3 text-[#6C7A89] hover:text-[#FFFFFF] transition-colors"
          >
            <EndIcon className="w-4 h-4" />
          </button>
        )}
      </div>
      {error && <span className="text-xs text-rose-400 mt-0.5">{error}</span>}
    </div>
  );
};

export default Input;
