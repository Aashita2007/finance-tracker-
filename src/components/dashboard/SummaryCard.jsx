import React from 'react';
import { TrendingUp, TrendingDown, Pencil } from 'lucide-react';
import { formatCurrency, formatPercent } from '../../utils/formatters';

const SummaryCard = ({ title, amount, percentChange, icon: Icon, colorScheme = 'sage', currency = '₹', onEdit }) => {
  const isPositive = percentChange >= 0;
  const isExpenseCard = title.toLowerCase().includes('expense');

  // For expenses, negative percentage change is good (spent less)
  const isGoodTrend = isExpenseCard ? percentChange <= 0 : isPositive;

  const colorVariants = {
    sage: "border-l-4 border-l-[#FFFFFF] bg-[#202B36]",
    blue: "border-l-4 border-l-[#94A3B8] bg-[#202B36]",
    charcoal: "border-l-4 border-l-[#6C7A89] bg-[#202B36]",
    muted: "border-l-4 border-l-[#CBD5E1] bg-[#202B36]"
  };

  const iconBgVariants = {
    sage: "bg-[#6C7A89]/25 text-[#FFFFFF] border border-[#6C7A89]/40",
    blue: "bg-[#6C7A89]/25 text-[#FFFFFF] border border-[#6C7A89]/40",
    charcoal: "bg-[#6C7A89]/25 text-[#FFFFFF] border border-[#6C7A89]/40",
    muted: "bg-[#6C7A89]/25 text-[#FFFFFF] border border-[#6C7A89]/40"
  };

  return (
    <div className={`fin-card fin-card-hover p-5 rounded-2xl border border-[#6C7A89]/30 shadow-sm flex flex-col justify-between ${colorVariants[colorScheme]}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
          {title}
        </span>
        <div className="flex items-center gap-1.5">
          {onEdit && (
            <button
              type="button"
              onClick={onEdit}
              title={`Edit / Adjust ${title}`}
              className="p-1.5 rounded-lg text-[#6C7A89] hover:bg-[#6C7A89]/25 hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          )}
          <div className={`p-2.5 rounded-xl ${iconBgVariants[colorScheme]}`}>
            <Icon className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="text-2xl lg:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
          {formatCurrency(amount, currency)}
        </h3>

        <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold">
          <span
            className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full ${
              isGoodTrend
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
            }`}
          >
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {formatPercent(percentChange)}
          </span>
          <span className="text-[#6C7A89] text-[11px]">from last month</span>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
