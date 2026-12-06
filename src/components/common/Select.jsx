import React from 'react';

const Select = ({
  label,
  name,
  value,
  onChange,
  options = [],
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
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full py-2.5 px-3 text-sm rounded-xl border border-[#6C7A89]/40 bg-[#161E26] text-[#FFFFFF] focus:border-[#FFFFFF]/70 focus:ring-1 focus:ring-[#6C7A89] transition-all cursor-pointer"
        {...props}
      >
        {options.map((opt, i) => (
          <option key={i} value={typeof opt === 'object' ? opt.value : opt} className="bg-[#161E26] text-[#FFFFFF]">
            {typeof opt === 'object' ? opt.label : opt}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;
