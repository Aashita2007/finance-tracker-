import React from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Badge from '../components/common/Badge';
import { Sparkles, TrendingUp, ShoppingBag, PiggyBank, AlertTriangle, Lightbulb } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const getInsightIcon = (iconName) => {
  if (iconName === 'TrendingUp') return TrendingUp;
  if (iconName === 'ShoppingBag') return ShoppingBag;
  if (iconName === 'PiggyBank') return PiggyBank;
  return Sparkles;
};

const SmartInsights = () => {
  const { smartInsights } = useFinance();

  return (
    <LayoutWrapper>
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#202B36] text-[#FFFFFF] border border-[#6C7A89]/45 text-[#CBD5E1] text-xs font-bold mb-2">
          <Sparkles className="w-4 h-4 text-[#94A3B8]" />
          <span>AI-Powered Financial Intelligence</span>
        </div>
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
          Smart Financial Insights
        </h1>
        <p className="text-xs text-[#94A3B8]">Automated behavioral observations and recommendations</p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {smartInsights.map((insight) => {
          const Icon = getInsightIcon(insight.icon);

          let badgeVariant = 'blue';
          let borderAccent = 'border-l-4 border-l-[#6C7A89]';

          if (insight.type === 'warning') {
            badgeVariant = 'warning';
            borderAccent = 'border-l-4 border-l-amber-500';
          } else if (insight.type === 'positive') {
            badgeVariant = 'success';
            borderAccent = 'border-l-4 border-l-emerald-500';
          } else if (insight.type === 'saving') {
            badgeVariant = 'sage';
            borderAccent = 'border-l-4 border-l-[#FFFFFF]';
          }

          return (
            <div
              key={insight.id}
              className={`fin-card fin-card-hover p-6 rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 ${borderAccent} flex items-start gap-4`}
            >
              <div className="p-3.5 rounded-2xl bg-[#18212A] text-[#FFFFFF] shrink-0 border border-[#6C7A89]/30">
                <Icon className="w-6 h-6" />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
                    {insight.title}
                  </h3>
                  <Badge variant={badgeVariant}>{insight.category}</Badge>
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {insight.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </LayoutWrapper>
  );
};

export default SmartInsights;
