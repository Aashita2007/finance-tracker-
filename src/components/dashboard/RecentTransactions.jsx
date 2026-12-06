import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDownLeft, ExternalLink } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency, formatShortDate } from '../../utils/formatters';
import Badge from '../common/Badge';

const RecentTransactions = () => {
  const { transactions } = useFinance();
  const recentList = transactions.slice(0, 5);

  return (
    <div className="fin-card p-5 rounded-2xl border border-[#6C7A89]/30 bg-[#202B36]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Recent Transactions
          </h3>
          <p className="text-xs text-[#6C7A89]">Latest income and expense entries</p>
        </div>
        <Link
          to="/transactions"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFFFFF] hover:text-[#CBD5E1] hover:underline"
        >
          <span>View All</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#6C7A89]/30 text-[#6C7A89] font-bold uppercase tracking-wider">
              <th className="pb-3 px-2">Date</th>
              <th className="pb-3 px-2">Description</th>
              <th className="pb-3 px-2">Category</th>
              <th className="pb-3 px-2">Payment Method</th>
              <th className="pb-3 px-2">Type</th>
              <th className="pb-3 px-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#6C7A89]/20">
            {recentList.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-xs text-[#6C7A89]">
                  No transactions yet. Add income or expenses to see them here.
                </td>
              </tr>
            ) : (
              recentList.map((item) => {
                const isIncome = item.type === 'Income';
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-[#18212A] transition-colors"
                  >
                    <td className="py-3 px-2 font-medium text-[#94A3B8] whitespace-nowrap">
                      {formatShortDate(item.date)}
                    </td>
                    <td className="py-3 px-2 font-bold text-[#FFFFFF] whitespace-nowrap">
                      {item.description}
                    </td>
                    <td className="py-3 px-2 whitespace-nowrap">
                      <Badge variant="blue">{item.category}</Badge>
                    </td>
                    <td className="py-3 px-2 text-[#94A3B8] whitespace-nowrap">
                      {item.paymentMethod}
                    </td>
                    <td className="py-3 px-2 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          isIncome ? 'text-emerald-300' : 'text-rose-300'
                        }`}
                      >
                        {isIncome ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownLeft className="w-3.5 h-3.5" />}
                        {item.type}
                      </span>
                    </td>
                    <td
                      className={`py-3 px-2 text-right font-extrabold whitespace-nowrap ${
                        isIncome ? 'text-emerald-300' : 'text-[#FFFFFF]'
                      }`}
                    >
                      {isIncome ? '+' : '-'}{formatCurrency(item.amount)}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentTransactions;
