import React, { useState, useRef, useEffect } from 'react';
import LayoutWrapper from '../components/layout/LayoutWrapper';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { Bot, Send, User, Sparkles, RefreshCw, MessageSquare } from 'lucide-react';
import { aiSuggestedQuestions, mockAiAnswers } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/formatters';

const AIAssistant = () => {
  const { user } = useAuth();
  const { summary, expenseCategoryData } = useFinance();
  const currency = user?.currency || '₹';

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: `Hello ${user?.name || 'there'}! 👋 I am your FinTrack AI financial assistant. How can I help you analyze your budget, savings rate, or expenses today?`
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const savingsPct =
        summary.totalIncome > 0
          ? ((summary.totalSavings / summary.totalIncome) * 100).toFixed(1)
          : '0.0';
      const topCat = expenseCategoryData[0];

      let aiText =
        summary.totalIncome === 0 && summary.totalExpenses === 0
          ? `Your ledger currently starts at ${formatCurrency(0, currency)}. Add an income or expense from the Dashboard, and I'll analyze your real cashflow right away!`
          : mockAiAnswers[query] ||
            `Based on your live FinTrack ledger, your balance is **${formatCurrency(summary.totalBalance, currency)}** (Income: ${formatCurrency(summary.totalIncome, currency)}, Expenses: ${formatCurrency(summary.totalExpenses, currency)}, Savings rate: ${savingsPct}%).${topCat ? ` Your top spending category is **${topCat.name}** (${formatCurrency(topCat.value, currency)}).` : ''}`;

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: aiText
        }
      ]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#202B36] text-[#FFFFFF] border border-[#6C7A89]/45 text-[#CBD5E1] text-xs font-bold mb-2">
            <Bot className="w-4 h-4 text-[#94A3B8]" />
            <span>FinTrack AI Assistant (UI Demo)</span>
          </div>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#FFFFFF] to-[#6C7A89] bg-clip-text text-transparent">
            Personal Finance AI Co-Pilot
          </h1>
          <p className="text-xs text-[#94A3B8]">Ask natural language questions about your spending & budgets</p>
        </div>
      </div>

      {/* Chat Container */}
      <div className="fin-card rounded-2xl bg-[#202B36] border border-[#6C7A89]/30 h-[600px] flex flex-col justify-between overflow-hidden shadow-lg">
        {/* Chat Messages Stream */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {messages.map((msg) => {
            const isAi = msg.sender === 'ai';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-2xl ${isAi ? '' : 'ml-auto flex-row-reverse'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${
                    isAi
                      ? 'bg-gradient-to-r from-[#2A3744] to-[#6C7A89]/70 text-[#FFFFFF] font-bold shadow-md border border-[#FFFFFF]/30'
                      : 'bg-[#161E26] text-[#FFFFFF] font-bold shadow-md border border-[#6C7A89]/45'
                  }`}
                >
                  {isAi ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>

                {/* Bubble */}
                <div
                  className={`p-4 rounded-2xl text-xs md:text-sm leading-relaxed shadow-sm ${
                    isAi
                      ? 'bg-[#18212A] text-[#FFFFFF] border border-[#6C7A89]/30'
                      : 'bg-gradient-to-r from-[#2A3744] to-[#6C7A89]/70 text-[#FFFFFF] border border-[#FFFFFF]/35 font-medium'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-r from-[#2A3744] to-[#6C7A89]/70 text-[#FFFFFF] border border-[#FFFFFF]/35 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="p-4 rounded-2xl bg-[#18212A] border border-[#6C7A89]/30 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FFFFFF] animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-[#CBD5E1] animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-[#6C7A89] animate-bounce [animation-delay:0.4s]" />
                <span className="text-xs text-[#94A3B8] ml-2">FinTrack AI is analyzing your ledger...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions Pills */}
        <div className="px-6 py-3 bg-[#18212A] border-t border-[#6C7A89]/30 flex items-center gap-2 overflow-x-auto">
          <span className="text-[11px] font-bold text-[#94A3B8] shrink-0">Suggested:</span>
          {aiSuggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="px-3 py-1 text-xs rounded-xl bg-[#202B36] border border-[#6C7A89]/30 text-[#FFFFFF] hover:border-[#FFFFFF]/60 whitespace-nowrap transition-colors"
            >
              "{q}"
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-4 bg-[#202B36] border-t border-[#6C7A89]/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-3"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask FinTrack AI anything about your money, e.g. 'How can I save more?'..."
              className="flex-1 py-3 px-4 text-xs md:text-sm rounded-xl border border-[#6C7A89]/30 bg-[#18212A] text-[#FFFFFF] placeholder-[#6C7A89] focus:outline-none focus:ring-1 focus:ring-[#6C7A89]"
            />
            <Button type="submit" variant="primary" icon={Send} disabled={isTyping || !inputQuery.trim()}>
              Send
            </Button>
          </form>
        </div>
      </div>
    </LayoutWrapper>
  );
};

export default AIAssistant;
