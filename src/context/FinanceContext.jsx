import React, { createContext, useContext, useState, useEffect, useMemo, useRef } from 'react';
import {
  initialUserData,
  initialTransactions,
  initialBudgets,
  initialGoals,
  initialRecurring,
  initialSubscriptions,
  initialLoans,
  initialNotifications,
  initialSplitGroups,
  initialSplitExpenses
} from '../data/mockData';
import { useToast } from './ToastContext';
import { useAuth, getUserNamespace, getScopedKey } from './AuthContext';
import {
  readStorageJSON,
  writeStorageJSON,
  getCurrentMonthLabel,
  getMonthsSinceJan2026
} from '../utils/helpers';

const FinanceContext = createContext();

const CATEGORY_COLORS = {
  Food: '#FFFFFF',
  Shopping: '#CBD5E1',
  Bills: '#6C7A89',
  Travel: '#94A3B8',
  Transport: '#94A3B8',
  Rent: '#8595A6',
  Education: '#E2E8F0',
  Healthcare: '#A3B3C3',
  Entertainment: '#5A6775',
  Subscription: '#B0BEC5',
  Investment: '#7A8A99',
  Others: '#475569'
};

const FALLBACK_PALETTE = ['#FFFFFF', '#CBD5E1', '#94A3B8', '#6C7A89', '#8595A6', '#E2E8F0', '#5A6775', '#B0BEC5'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEK_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const loadUserFinanceState = (namespace) => {
  const initKey = getScopedKey(namespace, 'initialized');
  const isInitialized = readStorageJSON(initKey, null) === true;
  const isDemoUser = namespace === getUserNamespace(initialUserData.email);

  const loadCollection = (colKey, legacyKey, demoDefault) => {
    const scoped = readStorageJSON(getScopedKey(namespace, colKey), null);
    if (Array.isArray(scoped)) return scoped;

    if (!isInitialized && isDemoUser) {
      const legacy = legacyKey ? readStorageJSON(legacyKey, null) : null;
      return Array.isArray(legacy) ? legacy : demoDefault;
    }

    return [];
  };

  return {
    transactions: loadCollection('transactions', 'fintrack_transactions', initialTransactions),
    budgets: loadCollection('budgets', 'fintrack_budgets', initialBudgets),
    goals: loadCollection('goals', 'fintrack_goals', initialGoals),
    recurring: loadCollection('recurring', 'fintrack_recurring', initialRecurring),
    subscriptions: loadCollection('subscriptions', 'fintrack_subscriptions', initialSubscriptions),
    loans: loadCollection('loans', 'fintrack_loans', initialLoans),
    notifications: loadCollection('notifications', 'fintrack_notifications', initialNotifications),
    splitGroups: loadCollection('split_groups', 'fintrack_split_groups', initialSplitGroups),
    splitExpenses: loadCollection('split_expenses', 'fintrack_split_expenses', initialSplitExpenses)
  };
};

/**
 * Deducts `amountToDeduct` across transactions matching `txType`, deleting entries reduced to 0.
 */
const deductTransactionsByType = (list, txType, amountToDeduct) => {
  let remaining = Number(amountToDeduct) || 0;
  if (remaining <= 0) return list;

  return list.reduce((acc, tx) => {
    if (tx.type !== txType || remaining <= 0) {
      acc.push(tx);
      return acc;
    }
    const txAmount = Number(tx.amount) || 0;
    if (txAmount <= remaining) {
      remaining -= txAmount;
      // Entry fully consumed
      return acc;
    }
    acc.push({ ...tx, amount: Number((txAmount - remaining).toFixed(2)) });
    remaining = 0;
    return acc;
  }, []);
};

export const FinanceProvider = ({ children }) => {
  const { showToast } = useToast();
  const { user, sessionVersion } = useAuth();
  const namespace = getUserNamespace(user?.email);

  const initialState = loadUserFinanceState(namespace);

  const [transactions, setTransactions] = useState(initialState.transactions);
  const [budgets, setBudgets] = useState(initialState.budgets);
  const [goals, setGoals] = useState(initialState.goals);
  const [recurring, setRecurring] = useState(initialState.recurring);
  const [subscriptions, setSubscriptions] = useState(initialState.subscriptions);
  const [loans, setLoans] = useState(initialState.loans);
  const [notifications, setNotifications] = useState(initialState.notifications);
  const [splitGroups, setSplitGroups] = useState(initialState.splitGroups);
  const [splitExpenses, setSplitExpenses] = useState(initialState.splitExpenses);

  const [currentMonthKey, setCurrentMonthKey] = useState(() => getCurrentMonthLabel());
  const [selectedMonth, setSelectedMonth] = useState(() => getCurrentMonthLabel());

  // Automatically detect calendar month rollover so future months appear without reload
  useEffect(() => {
    const syncCalendarMonth = () => {
      const latest = getCurrentMonthLabel();
      setCurrentMonthKey((prev) => {
        if (prev !== latest) {
          setSelectedMonth((sel) => (sel === prev ? latest : sel));
          return latest;
        }
        return prev;
      });
    };

    const timer = setInterval(syncCalendarMonth, 60 * 1000);
    window.addEventListener('focus', syncCalendarMonth);
    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', syncCalendarMonth);
    };
  }, []);

  const availableMonths = useMemo(() => {
    void currentMonthKey;
    return getMonthsSinceJan2026(new Date());
  }, [currentMonthKey]);

  // Reload state whenever active user namespace or auth session changes
  const activeSessionRef = useRef(`${namespace}:${sessionVersion}`);
  useEffect(() => {
    const nextKey = `${namespace}:${sessionVersion}`;
    if (activeSessionRef.current !== nextKey) {
      activeSessionRef.current = nextKey;
      const loaded = loadUserFinanceState(namespace);
      setTransactions(loaded.transactions);
      setBudgets(loaded.budgets);
      setGoals(loaded.goals);
      setRecurring(loaded.recurring);
      setSubscriptions(loaded.subscriptions);
      setLoans(loaded.loans);
      setNotifications(loaded.notifications);
      setSplitGroups(loaded.splitGroups);
      setSplitExpenses(loaded.splitExpenses);
    }
  }, [namespace, sessionVersion]);

  // Persist scoped user collections
  useEffect(() => {
    writeStorageJSON(getScopedKey(namespace, 'transactions'), transactions);
  }, [namespace, transactions]);

  useEffect(() => {
    writeStorageJSON(getScopedKey(namespace, 'budgets'), budgets);
  }, [namespace, budgets]);

  useEffect(() => {
    writeStorageJSON(getScopedKey(namespace, 'goals'), goals);
  }, [namespace, goals]);

  useEffect(() => {
    writeStorageJSON(getScopedKey(namespace, 'recurring'), recurring);
  }, [namespace, recurring]);

  useEffect(() => {
    writeStorageJSON(getScopedKey(namespace, 'subscriptions'), subscriptions);
  }, [namespace, subscriptions]);

  useEffect(() => {
    writeStorageJSON(getScopedKey(namespace, 'loans'), loans);
  }, [namespace, loans]);

  useEffect(() => {
    writeStorageJSON(getScopedKey(namespace, 'notifications'), notifications);
  }, [namespace, notifications]);

  useEffect(() => {
    writeStorageJSON(getScopedKey(namespace, 'split_groups'), splitGroups);
  }, [namespace, splitGroups]);

  useEffect(() => {
    writeStorageJSON(getScopedKey(namespace, 'split_expenses'), splitExpenses);
  }, [namespace, splitExpenses]);

  // Derived financial summary recalculation
  const totalIncome = transactions
    .filter((t) => t.type === 'Income')
    .reduce((acc, curr) => acc + Number(curr.amount || 0), 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'Expense')
    .reduce((acc, curr) => acc + Number(curr.amount || 0), 0);

  const totalSavings = Math.max(0, totalIncome - totalExpenses);
  const totalBalance = totalSavings;

  // Dynamic monthly chart data derived from transactions
  const chartMonthlyData = useMemo(() => {
    if (transactions.length === 0) return [];

    const byMonth = {};
    transactions.forEach((tx) => {
      const dateStr = tx.date || new Date().toISOString().split('T')[0];
      const d = new Date(dateStr);
      const valid = !Number.isNaN(d.getTime());
      const key = valid
        ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
        : 'Current';
      const label = valid
        ? `${MONTH_NAMES[d.getMonth()]} ${String(d.getFullYear()).slice(-2)}`
        : 'Current';

      if (!byMonth[key]) {
        byMonth[key] = { key, month: label, income: 0, expenses: 0, savings: 0 };
      }
      const amt = Number(tx.amount || 0);
      if (tx.type === 'Income') byMonth[key].income += amt;
      if (tx.type === 'Expense') byMonth[key].expenses += amt;
      byMonth[key].savings = Math.max(0, byMonth[key].income - byMonth[key].expenses);
    });

    return Object.values(byMonth).sort((a, b) => a.key.localeCompare(b.key));
  }, [transactions]);

  // Dynamic expense category breakdown
  const expenseCategoryData = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'Expense');
    if (expenses.length === 0) return [];

    const totals = {};
    expenses.forEach((tx) => {
      const cat = tx.category || 'Others';
      totals[cat] = (totals[cat] || 0) + Number(tx.amount || 0);
    });

    return Object.entries(totals)
      .map(([name, value], idx) => ({
        name,
        value,
        color: CATEGORY_COLORS[name] || FALLBACK_PALETTE[idx % FALLBACK_PALETTE.length]
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  // Dynamic spending trend data
  const spendingTrendData = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'Expense');
    if (expenses.length === 0) {
      return { weekly: [], monthly: [], yearly: [] };
    }

    const weekMap = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };
    const yearMap = {};

    expenses.forEach((tx) => {
      const d = new Date(tx.date || new Date().toISOString().split('T')[0]);
      if (!Number.isNaN(d.getTime())) {
        const dayLabel = WEEK_DAYS[d.getDay()];
        weekMap[dayLabel] = (weekMap[dayLabel] || 0) + Number(tx.amount || 0);

        const yr = String(d.getFullYear());
        yearMap[yr] = (yearMap[yr] || 0) + Number(tx.amount || 0);
      }
    });

    return {
      weekly: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => ({
        day,
        amount: weekMap[day] || 0
      })),
      monthly: chartMonthlyData.map((m) => ({ day: m.month, amount: m.expenses })),
      yearly: Object.entries(yearMap)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([day, amount]) => ({ day, amount }))
    };
  }, [transactions, chartMonthlyData]);

  // Dynamic percentage trends compared against prior month (0 when no prior data)
  const summary = useMemo(() => {
    const calcDelta = (curr, prev) => {
      if (!prev || prev <= 0) return 0;
      return Number((((curr - prev) / prev) * 100).toFixed(1));
    };

    const len = chartMonthlyData.length;
    const latest = len >= 1 ? chartMonthlyData[len - 1] : null;
    const previous = len >= 2 ? chartMonthlyData[len - 2] : null;

    return {
      totalBalance,
      totalIncome,
      totalExpenses,
      totalSavings,
      balanceChangePercent: previous ? calcDelta(latest.savings, previous.savings) : 0,
      incomeChangePercent: previous ? calcDelta(latest.income, previous.income) : 0,
      expenseChangePercent: previous ? calcDelta(latest.expenses, previous.expenses) : 0,
      savingsChangePercent: previous ? calcDelta(latest.savings, previous.savings) : 0
    };
  }, [totalBalance, totalIncome, totalExpenses, totalSavings, chartMonthlyData]);

  // Dynamic smart insights
  const smartInsights = useMemo(() => {
    if (transactions.length === 0) {
      return [
        {
          id: 'ins-empty',
          type: 'info',
          title: 'Fresh Start at Zero Balance',
          description: 'Add your first income or opening balance using Quick Actions or "Adjust Total" to begin tracking.'
        }
      ];
    }

    const list = [];
    if (totalIncome > 0) {
      const savingsRate = Math.round((totalSavings / totalIncome) * 100);
      list.push({
        id: 'ins-savings',
        type: savingsRate >= 20 ? 'success' : 'warning',
        title: `Savings Rate at ${savingsRate}%`,
        description:
          savingsRate >= 20
            ? `Great discipline! You retained ${savingsRate}% of your recorded income.`
            : 'Expenses are taking up most of your income. Consider reviewing discretionary spending.'
      });
    }

    if (expenseCategoryData.length > 0) {
      const top = expenseCategoryData[0];
      list.push({
        id: 'ins-top-cat',
        type: 'info',
        title: `Top Expense: ${top.name}`,
        description: `Your highest spend category is ${top.name} (${top.value.toLocaleString('en-IN')}).`
      });
    }

    const overBudget = budgets.find((b) => b.allocated > 0 && b.spent / b.allocated >= 0.8);
    if (overBudget) {
      const pct = Math.round((overBudget.spent / overBudget.allocated) * 100);
      list.push({
        id: 'ins-budget',
        type: 'warning',
        title: `${overBudget.category} Budget at ${pct}%`,
        description: `You have used ${pct}% of your ${overBudget.category} budget.`
      });
    }

    return list;
  }, [transactions.length, totalIncome, totalSavings, expenseCategoryData, budgets]);

  // Erase ALL financial data and reset user to 0 balance
  const eraseAllData = () => {
    setTransactions([]);
    setBudgets([]);
    setGoals([]);
    setRecurring([]);
    setSubscriptions([]);
    setLoans([]);
    setNotifications([]);
    setSplitGroups([]);
    setSplitExpenses([]);

    const colKeys = [
      'transactions',
      'budgets',
      'goals',
      'recurring',
      'subscriptions',
      'loans',
      'notifications',
      'split_groups',
      'split_expenses'
    ];
    colKeys.forEach((k) => writeStorageJSON(getScopedKey(namespace, k), []));
    writeStorageJSON(getScopedKey(namespace, 'initialized'), true);

    showToast('All data erased! Balance reset to 0.', 'info');
  };

  // Optional: restore demo sample data for previewing
  const restoreDemoData = () => {
    setTransactions(initialTransactions);
    setBudgets(initialBudgets);
    setGoals(initialGoals);
    setRecurring(initialRecurring);
    setSubscriptions(initialSubscriptions);
    setLoans(initialLoans);
    setNotifications(initialNotifications);
    setSplitGroups(initialSplitGroups);
    setSplitExpenses(initialSplitExpenses);
    writeStorageJSON(getScopedKey(namespace, 'initialized'), true);
    showToast('Sample demo data restored!', 'success');
  };

  /**
   * Adjusts Total Balance, Total Income, or Total Expenses:
   * - mode: 'add' | 'subtract' | 'replace' | 'clear'
   * - target: 'balance' | 'income' | 'expense'
   */
  const adjustTotal = ({ target = 'balance', mode = 'add', amount = 0, note = '' }) => {
    const numericAmount = Math.max(0, Number(amount) || 0);
    const today = new Date().toISOString().split('T')[0];

    if (mode === 'clear') {
      if (target === 'balance') {
        setTransactions([]);
        setBudgets((prev) => prev.map((b) => ({ ...b, spent: 0 })));
        showToast('Old balance cleared to 0!', 'info');
      } else if (target === 'income') {
        setTransactions((prev) => prev.filter((t) => t.type !== 'Income'));
        showToast('Old income amounts cleared to 0!', 'info');
      } else if (target === 'expense') {
        setTransactions((prev) => prev.filter((t) => t.type !== 'Expense'));
        setBudgets((prev) => prev.map((b) => ({ ...b, spent: 0 })));
        showToast('Old expenses cleared to 0!', 'info');
      }
      return;
    }

    if (mode === 'replace') {
      if (target === 'balance') {
        const nextList =
          numericAmount > 0
            ? [
                {
                  id: `tx-adj-${Date.now()}`,
                  date: today,
                  description: note || 'Updated Total Balance',
                  category: 'Salary',
                  paymentMethod: 'Bank',
                  type: 'Income',
                  amount: numericAmount
                }
              ]
            : [];
        setTransactions(nextList);
        setBudgets((prev) => prev.map((b) => ({ ...b, spent: 0 })));
        showToast('Total balance updated!', 'success');
      } else if (target === 'income') {
        setTransactions((prev) => {
          const withoutIncome = prev.filter((t) => t.type !== 'Income');
          if (numericAmount <= 0) return withoutIncome;
          return [
            {
              id: `tx-inc-${Date.now()}`,
              date: today,
              description: note || 'Updated Total Income',
              category: 'Salary',
              paymentMethod: 'Bank',
              type: 'Income',
              amount: numericAmount
            },
            ...withoutIncome
          ];
        });
        showToast('Total income replaced!', 'success');
      } else if (target === 'expense') {
        setTransactions((prev) => {
          const withoutExpense = prev.filter((t) => t.type !== 'Expense');
          if (numericAmount <= 0) return withoutExpense;
          return [
            {
              id: `tx-exp-${Date.now()}`,
              date: today,
              description: note || 'Updated Total Expenses',
              category: 'Others',
              paymentMethod: 'UPI',
              type: 'Expense',
              amount: numericAmount
            },
            ...withoutExpense
          ];
        });
        showToast('Total expenses replaced!', 'success');
      }
      return;
    }

    if (numericAmount <= 0) {
      showToast('Please enter an amount greater than 0.', 'warning');
      return;
    }

    if (mode === 'add') {
      const isExpense = target === 'expense';
      const created = {
        id: `tx-adj-${Date.now()}`,
        date: today,
        description:
          note ||
          (target === 'expense'
            ? 'Added Expense Amount'
            : target === 'income'
            ? 'Added Income Amount'
            : 'Added to Balance'),
        category: isExpense ? 'Others' : 'Salary',
        paymentMethod: isExpense ? 'UPI' : 'Bank',
        type: isExpense ? 'Expense' : 'Income',
        amount: numericAmount
      };
      setTransactions((prev) => [created, ...prev]);
      showToast(`Added ${user?.currency || '₹'}${numericAmount.toLocaleString('en-IN')}!`, 'success');
      return;
    }

    if (mode === 'subtract') {
      const txType = target === 'expense' ? 'Expense' : 'Income';
      setTransactions((prev) => deductTransactionsByType(prev, txType, numericAmount));
      showToast(`Removed ${user?.currency || '₹'}${numericAmount.toLocaleString('en-IN')} from old ${target}!`, 'info');
    }
  };

  // Transaction CRUD
  const addTransaction = (newTx) => {
    const created = {
      id: `tx-${Date.now()}`,
      date: newTx.date || new Date().toISOString().split('T')[0],
      ...newTx,
      amount: Number(newTx.amount)
    };
    setTransactions((prev) => [created, ...prev]);

    if (newTx.type === 'Expense') {
      setBudgets((prev) =>
        prev.map((b) => {
          if (b.category.toLowerCase() === (newTx.category || '').toLowerCase()) {
            return { ...b, spent: b.spent + Number(newTx.amount) };
          }
          return b;
        })
      );
    }

    showToast(`${newTx.type} added successfully!`, 'success');
  };

  const deleteTransaction = (id) => {
    const target = transactions.find((t) => t.id === id);
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    if (target && target.type === 'Expense') {
      setBudgets((prev) =>
        prev.map((b) => {
          if (b.category.toLowerCase() === (target.category || '').toLowerCase()) {
            return { ...b, spent: Math.max(0, b.spent - Number(target.amount || 0)) };
          }
          return b;
        })
      );
    }
    showToast('Transaction deleted', 'info');
  };

  // Budget Actions
  const addBudget = (newBudget) => {
    const created = {
      id: `b-${Date.now()}`,
      category: newBudget.category,
      allocated: Number(newBudget.allocated),
      spent: Number(newBudget.spent) || 0
    };
    setBudgets((prev) => [...prev, created]);
    showToast('Budget category added!', 'success');
  };

  const updateBudget = (updated) => {
    setBudgets((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
    showToast('Budget updated!', 'success');
  };

  const deleteBudget = (id) => {
    setBudgets((prev) => prev.filter((b) => b.id !== id));
    showToast('Budget removed', 'info');
  };

  // Goal Actions
  const addGoal = (newGoal) => {
    const created = {
      id: `g-${Date.now()}`,
      title: newGoal.title,
      targetAmount: Number(newGoal.targetAmount),
      savedAmount: Number(newGoal.savedAmount) || 0,
      targetDate: newGoal.targetDate || '2026-12-31',
      category: newGoal.category || 'General',
      iconName: newGoal.iconName || 'Target'
    };
    setGoals((prev) => [...prev, created]);
    showToast('Savings goal created!', 'success');
  };

  const contributeGoal = (goalId, amount) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id === goalId) {
          const newSaved = g.savedAmount + Number(amount);
          if (newSaved >= g.targetAmount) {
            showToast(`Congratulations! Goal "${g.title}" achieved! 🎉`, 'success');
          } else {
            showToast(`Added ${user?.currency || '₹'}${amount} to ${g.title}!`, 'success');
          }
          return { ...g, savedAmount: newSaved };
        }
        return g;
      })
    );
  };

  const deleteGoal = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
    showToast('Goal deleted', 'info');
  };

  // Subscriptions Actions
  const addSubscription = (newSub) => {
    const created = {
      id: `sub-${Date.now()}`,
      name: newSub.name,
      cost: Number(newSub.cost),
      cycle: newSub.cycle || 'monthly',
      renewalDate: newSub.renewalDate || '2026-09-30',
      category: newSub.category || 'General'
    };
    setSubscriptions((prev) => [...prev, created]);
    showToast('Subscription added!', 'success');
  };

  const deleteSubscription = (id) => {
    setSubscriptions((prev) => prev.filter((s) => s.id !== id));
    showToast('Subscription removed', 'info');
  };

  // Recurring Actions
  const addRecurring = (newRec) => {
    const created = {
      id: `rec-${Date.now()}`,
      title: newRec.title,
      amount: Number(newRec.amount),
      frequency: newRec.frequency || 'Monthly',
      nextPayment: newRec.nextPayment || '2026-09-30',
      category: newRec.category || 'General',
      status: 'Active',
      paymentMethod: newRec.paymentMethod || 'Bank Deposit'
    };
    setRecurring((prev) => [...prev, created]);
    showToast('Recurring payment scheduled!', 'success');
  };

  const toggleRecurringStatus = (id) => {
    setRecurring((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const nextStatus = r.status === 'Active' ? 'Paused' : 'Active';
          showToast(`Payment ${r.title} ${nextStatus}`, 'info');
          return { ...r, status: nextStatus };
        }
        return r;
      })
    );
  };

  const deleteRecurring = (id) => {
    setRecurring((prev) => prev.filter((r) => r.id !== id));
    showToast('Recurring payment deleted', 'info');
  };

  // Loans Actions
  const addLoan = (newLoan) => {
    const created = {
      id: `loan-${Date.now()}`,
      name: newLoan.name,
      principal: Number(newLoan.principal),
      paid: Number(newLoan.paid) || 0,
      remaining: Number(newLoan.principal) - (Number(newLoan.paid) || 0),
      monthlyEMI: Number(newLoan.monthlyEMI),
      lender: newLoan.lender || 'Bank',
      interestRate: newLoan.interestRate || '8.5%'
    };
    setLoans((prev) => [...prev, created]);
    showToast('Loan added to tracker!', 'success');
  };

  const payEMI = (loanId, emiAmount) => {
    setLoans((prev) =>
      prev.map((l) => {
        if (l.id === loanId) {
          const newPaid = l.paid + Number(emiAmount);
          const newRemaining = Math.max(0, l.principal - newPaid);
          showToast(`EMI payment of ${user?.currency || '₹'}${emiAmount} recorded!`, 'success');
          return { ...l, paid: newPaid, remaining: newRemaining };
        }
        return l;
      })
    );
  };

  const deleteLoan = (id) => {
    setLoans((prev) => prev.filter((l) => l.id !== id));
    showToast('Loan record removed', 'info');
  };

  // Notification Actions
  const markNotificationAsRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    showToast('Notifications cleared', 'info');
  };

  // Split Bills Actions
  const addSplitGroup = (newGroup) => {
    const currentUserLabel = `${user?.name || 'You'} (You)`;
    const created = {
      id: `sg-${Date.now()}`,
      name: newGroup.name,
      category: newGroup.category || 'Trip',
      members: newGroup.members || [currentUserLabel],
      createdAt: new Date().toISOString().split('T')[0]
    };
    setSplitGroups((prev) => [created, ...prev]);
    showToast(`Split Group "${newGroup.name}" created!`, 'success');
  };

  const deleteSplitGroup = (groupId) => {
    setSplitGroups((prev) => prev.filter((g) => g.id !== groupId));
    setSplitExpenses((prev) => prev.filter((e) => e.groupId !== groupId));
    showToast('Split group removed', 'info');
  };

  const addSplitExpense = (newExpense) => {
    const currentUserLabel = `${user?.name || 'You'} (You)`;
    const created = {
      id: `se-${Date.now()}`,
      groupId: newExpense.groupId,
      title: newExpense.title,
      totalAmount: Number(newExpense.totalAmount),
      paidBy: newExpense.paidBy || currentUserLabel,
      date: newExpense.date || new Date().toISOString().split('T')[0],
      splitMethod: 'equal',
      members: newExpense.members || [currentUserLabel],
      settledMembers: []
    };
    setSplitExpenses((prev) => [created, ...prev]);

    if (newExpense.paidBy === currentUserLabel || newExpense.paidBy === 'Aashita (You)') {
      addTransaction({
        description: `Split Bill: ${newExpense.title}`,
        amount: Number(newExpense.totalAmount),
        category: 'Others',
        paymentMethod: 'UPI',
        type: 'Expense',
        date: newExpense.date || new Date().toISOString().split('T')[0]
      });
    }

    showToast(`Split bill "${newExpense.title}" added!`, 'success');
  };

  const settleMemberExpense = (expenseId, memberName) => {
    setSplitExpenses((prev) =>
      prev.map((exp) => {
        if (exp.id === expenseId) {
          const isAlreadySettled = exp.settledMembers.includes(memberName);
          const updatedSettled = isAlreadySettled
            ? exp.settledMembers.filter((m) => m !== memberName)
            : [...exp.settledMembers, memberName];

          if (!isAlreadySettled) {
            showToast(`Settled share for ${memberName}!`, 'success');
          } else {
            showToast(`Unsettled share for ${memberName}`, 'info');
          }
          return { ...exp, settledMembers: updatedSettled };
        }
        return exp;
      })
    );
  };

  const deleteSplitExpense = (expenseId) => {
    setSplitExpenses((prev) => prev.filter((e) => e.id !== expenseId));
    showToast('Split expense item deleted', 'info');
  };

  return (
    <FinanceContext.Provider
      value={{
        summary,
        transactions,
        budgets,
        goals,
        recurring,
        subscriptions,
        loans,
        notifications,
        smartInsights,
        chartMonthlyData,
        expenseCategoryData,
        spendingTrendData,
        availableMonths,
        selectedMonth,
        setSelectedMonth,
        splitGroups,
        splitExpenses,

        // Actions
        eraseAllData,
        restoreDemoData,
        adjustTotal,
        addTransaction,
        deleteTransaction,
        addBudget,
        updateBudget,
        deleteBudget,
        addGoal,
        contributeGoal,
        deleteGoal,
        addSubscription,
        deleteSubscription,
        addRecurring,
        toggleRecurringStatus,
        deleteRecurring,
        addLoan,
        payEMI,
        deleteLoan,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        clearAllNotifications,
        addSplitGroup,
        deleteSplitGroup,
        addSplitExpense,
        settleMemberExpense,
        deleteSplitExpense
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within a FinanceProvider');
  return context;
};
