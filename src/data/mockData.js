export const initialUserData = {
  name: "Aashita",
  email: "aashita@example.com",
  currency: "₹",
  monthlyIncome: 70000,
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80"
};

export const initialSummary = {
  totalBalance: 52450,
  totalIncome: 70000,
  totalExpenses: 17550,
  totalSavings: 52450,
  balanceChangePercent: 12.4,
  incomeChangePercent: 5.2,
  expenseChangePercent: -8.5,
  savingsChangePercent: 15.1
};

export const chartMonthlyData = [
  { month: "Jan", income: 65000, expenses: 21000, savings: 44000 },
  { month: "Feb", income: 65000, expenses: 19500, savings: 45500 },
  { month: "Mar", income: 68000, expenses: 22000, savings: 46000 },
  { month: "Apr", income: 68000, expenses: 18000, savings: 50000 },
  { month: "May", income: 70000, expenses: 20500, savings: 49500 },
  { month: "Jun", income: 70000, expenses: 16800, savings: 53200 },
  { month: "Jul", income: 72000, expenses: 19000, savings: 53000 },
  { month: "Aug", income: 70000, expenses: 17550, savings: 52450 }
];

export const expenseCategoryData = [
  { name: "Food", value: 4200, color: "#FFFFFF" },
  { name: "Shopping", value: 4800, color: "#CBD5E1" },
  { name: "Bills", value: 2500, color: "#6C7A89" },
  { name: "Travel", value: 1800, color: "#94A3B8" },
  { name: "Education", value: 1500, color: "#E2E8F0" },
  { name: "Healthcare", value: 1200, color: "#A3B3C3" },
  { name: "Entertainment", value: 950, color: "#5A6775" },
  { name: "Others", value: 600, color: "#475569" }
];

export const spendingTrendData = {
  weekly: [
    { day: "Mon", amount: 450 },
    { day: "Tue", amount: 1200 },
    { day: "Wed", amount: 800 },
    { day: "Thu", amount: 350 },
    { day: "Fri", amount: 2100 },
    { day: "Sat", amount: 3400 },
    { day: "Sun", amount: 1250 }
  ],
  monthly: chartMonthlyData.map(item => ({ day: item.month, amount: item.expenses })),
  yearly: [
    { day: "2023", amount: 210000 },
    { day: "2024", amount: 235000 },
    { day: "2025", amount: 218000 },
    { day: "2026", amount: 154350 }
  ]
};

export const initialTransactions = [
  {
    id: "tx-1",
    date: "2026-08-30",
    description: "Dinner at Bistro",
    category: "Food",
    paymentMethod: "UPI",
    type: "Expense",
    amount: 500
  },
  {
    id: "tx-2",
    date: "2026-08-28",
    description: "Monthly Salary Credited",
    category: "Salary",
    paymentMethod: "Bank",
    type: "Income",
    amount: 50000
  },
  {
    id: "tx-3",
    date: "2026-08-25",
    description: "Weekend Clothes Shopping",
    category: "Shopping",
    paymentMethod: "Card",
    type: "Expense",
    amount: 1500
  },
  {
    id: "tx-4",
    date: "2026-08-22",
    description: "Electricity & Water Bill",
    category: "Bills",
    paymentMethod: "Net Banking",
    type: "Expense",
    amount: 1200
  },
  {
    id: "tx-5",
    date: "2026-08-20",
    description: "Freelance Project Milestone",
    category: "Freelancing",
    paymentMethod: "UPI",
    type: "Income",
    amount: 20000
  },
  {
    id: "tx-6",
    date: "2026-08-18",
    description: "Cab ride to Airport",
    category: "Travel",
    paymentMethod: "Wallet",
    type: "Expense",
    amount: 850
  },
  {
    id: "tx-7",
    date: "2026-08-15",
    description: "Netflix Subscription Renewal",
    category: "Subscription",
    paymentMethod: "UPI",
    type: "Expense",
    amount: 649
  },
  {
    id: "tx-8",
    date: "2026-08-10",
    description: "Monthly Supermarket Groceries",
    category: "Food",
    paymentMethod: "Card",
    type: "Expense",
    amount: 3700
  },
  {
    id: "tx-9",
    date: "2026-08-05",
    description: "Stock Dividend Earnings",
    category: "Investment",
    paymentMethod: "Bank",
    type: "Income",
    amount: 1500
  },
  {
    id: "tx-10",
    date: "2026-08-01",
    description: "Apartment Rent Payment",
    category: "Rent",
    paymentMethod: "Net Banking",
    type: "Expense",
    amount: 12000
  }
];

export const initialBudgets = [
  { id: "b-1", category: "Food", allocated: 5000, spent: 4200 },
  { id: "b-2", category: "Shopping", allocated: 5000, spent: 4800 },
  { id: "b-3", category: "Travel", allocated: 3000, spent: 1800 },
  { id: "b-4", category: "Rent", allocated: 12000, spent: 12000 },
  { id: "b-5", category: "Bills", allocated: 3000, spent: 2500 },
  { id: "b-6", category: "Entertainment", allocated: 2000, spent: 950 }
];

export const initialGoals = [
  {
    id: "g-1",
    title: "New Laptop",
    targetAmount: 80000,
    savedAmount: 45000,
    targetDate: "2026-12-31",
    category: "Tech",
    iconName: "Laptop"
  },
  {
    id: "g-2",
    title: "Emergency Fund",
    targetAmount: 100000,
    savedAmount: 60000,
    targetDate: "2027-03-31",
    category: "Savings",
    iconName: "ShieldCheck"
  },
  {
    id: "g-3",
    title: "Vacation Trip to Bali",
    targetAmount: 50000,
    savedAmount: 20000,
    targetDate: "2026-11-15",
    category: "Travel",
    iconName: "Plane"
  }
];

export const initialRecurring = [
  {
    id: "rec-1",
    title: "House Rent",
    amount: 12000,
    frequency: "Monthly",
    nextPayment: "2026-09-01",
    category: "Rent",
    status: "Active",
    paymentMethod: "Net Banking"
  },
  {
    id: "rec-2",
    title: "Broadband Internet",
    amount: 799,
    frequency: "Monthly",
    nextPayment: "2026-09-05",
    category: "Bills",
    status: "Active",
    paymentMethod: "UPI"
  },
  {
    id: "rec-3",
    title: "Employer Salary",
    amount: 50000,
    frequency: "Monthly",
    nextPayment: "2026-09-28",
    category: "Salary",
    status: "Active",
    paymentMethod: "Bank Deposit",
    type: "Income"
  },
  {
    id: "rec-4",
    title: "Health Insurance Premium",
    amount: 5000,
    frequency: "Yearly",
    nextPayment: "2026-10-15",
    category: "Healthcare",
    status: "Upcoming",
    paymentMethod: "Card"
  }
];

export const initialSubscriptions = [
  {
    id: "sub-1",
    name: "Netflix Premium",
    cost: 649,
    cycle: "monthly",
    renewalDate: "2026-09-05",
    category: "Entertainment",
    icon: "Tv"
  },
  {
    id: "sub-2",
    name: "Spotify Premium",
    cost: 119,
    cycle: "monthly",
    renewalDate: "2026-09-10",
    category: "Music",
    icon: "Music"
  },
  {
    id: "sub-3",
    name: "Amazon Prime Video",
    cost: 299,
    cycle: "monthly",
    renewalDate: "2026-09-18",
    category: "Entertainment",
    icon: "Film"
  },
  {
    id: "sub-4",
    name: "iCloud 200GB Storage",
    cost: 75,
    cycle: "monthly",
    renewalDate: "2026-09-22",
    category: "Cloud",
    icon: "Cloud"
  },
  {
    id: "sub-5",
    name: "Fitness Gym Pass",
    cost: 424,
    cycle: "monthly",
    renewalDate: "2026-09-25",
    category: "Health",
    icon: "Dumbbell"
  }
];

export const initialLoans = [
  {
    id: "loan-1",
    name: "Education Loan",
    principal: 200000,
    paid: 60000,
    remaining: 140000,
    monthlyEMI: 5000,
    lender: "HDFC Bank",
    interestRate: "8.5%"
  },
  {
    id: "loan-2",
    name: "Car Loan",
    principal: 500000,
    paid: 250000,
    remaining: 250000,
    monthlyEMI: 12500,
    lender: "ICICI Bank",
    interestRate: "9.2%"
  }
];

export const initialNotifications = [
  {
    id: "notif-1",
    type: "warning",
    message: "Your Food budget is 84% used.",
    timestamp: "10 mins ago",
    read: false
  },
  {
    id: "notif-2",
    type: "info",
    message: "Your Netflix subscription renews tomorrow.",
    timestamp: "2 hours ago",
    read: false
  },
  {
    id: "notif-3",
    type: "warning",
    message: "You spent 35% more on Shopping than last month.",
    timestamp: "1 day ago",
    read: true
  },
  {
    id: "notif-4",
    type: "success",
    message: "You are ₹5,000 away from your savings goal: New Laptop.",
    timestamp: "2 days ago",
    read: true
  }
];

export const smartInsights = [
  {
    id: "in-1",
    type: "warning",
    title: "Food Expense Surge",
    description: "Your Food expenses increased by 22% compared to last month. Consider meal planning.",
    icon: "TrendingUp",
    category: "Warning"
  },
  {
    id: "in-2",
    type: "info",
    title: "Highest Category",
    description: "Shopping is currently your highest variable spending category this month (₹4,800).",
    icon: "ShoppingBag",
    category: "Information"
  },
  {
    id: "in-3",
    type: "positive",
    title: "Healthy Savings Rate",
    description: "You are saving 18% of your monthly income. Keep up the disciplined routine!",
    icon: "PiggyBank",
    category: "Positive"
  },
  {
    id: "in-4",
    type: "saving",
    title: "Reduced Overall Spending",
    description: "Your total monthly spending is ₹2,950 lower than the same period last month.",
    icon: "Sparkles",
    category: "Saving Tip"
  }
];

export const aiSuggestedQuestions = [
  "How much did I spend this month?",
  "Where am I spending the most?",
  "Compare this month with last month.",
  "How can I reduce my expenses?",
  "What's my savings rate?"
];

export const mockAiAnswers = {
  "How much did I spend this month?": "You have spent **₹17,550** so far this month across 8 active expense categories, which is 8.5% lower than last month's spending.",
  "Where am I spending the most?": "Your top spending categories this month are **Shopping (₹4,800)**, **Food (₹4,200)**, and **Bills (₹2,500)**.",
  "Compare this month with last month.": "This month your income was **₹70,000** (up 5.2%) and expenses were **₹17,550** (down 8.5%), boosting your total savings to **₹52,450**.",
  "How can I reduce my expenses?": "Here are 3 tips:\n1. Your Shopping category is at 96% of its budget (₹4,800/₹5,000). Pausing non-essential buys saves ~₹1,500.\n2. Review your ₹1,566/mo recurring subscriptions.\n3. Cooking at home 2 days/week can cut food expenses by ~₹1,200.",
  "What's my savings rate?": "Your current savings rate is **74.9%** (saved ₹52,450 out of ₹70,000 net income). Excellent financial discipline!"
};

export const initialSplitGroups = [
  {
    id: "sg-1",
    name: "Goa Vacation Trip 2026 🏖️",
    category: "Trip",
    members: ["Aashita (You)", "Rahul", "Priya", "Amit"],
    createdAt: "2026-08-20"
  },
  {
    id: "sg-2",
    name: "Shared Hospital Medical Bill 🏥",
    category: "Healthcare",
    members: ["Aashita (You)", "Rohan", "Sneha", "Vikram", "Neha"],
    createdAt: "2026-08-25"
  },
  {
    id: "sg-3",
    name: "Flat 302 Apartment Rent & Supplies 🏠",
    category: "Household",
    members: ["Aashita (You)", "Priya"],
    createdAt: "2026-08-01"
  }
];

export const initialSplitExpenses = [
  {
    id: "se-1",
    groupId: "sg-1",
    title: "Beach Shack Dinner & Drinks",
    totalAmount: 6000,
    paidBy: "Aashita (You)",
    date: "2026-08-21",
    splitMethod: "equal",
    members: ["Aashita (You)", "Rahul", "Priya", "Amit"],
    settledMembers: ["Rahul"]
  },
  {
    id: "se-2",
    groupId: "sg-1",
    title: "Resort Stay & Scuba Package",
    totalAmount: 20000,
    paidBy: "Rahul",
    date: "2026-08-22",
    splitMethod: "equal",
    members: ["Aashita (You)", "Rahul", "Priya", "Amit"],
    settledMembers: []
  },
  {
    id: "se-3",
    groupId: "sg-2",
    title: "City Hospital Emergency Admission & Diagnostic Tests",
    totalAmount: 25000,
    paidBy: "Aashita (You)",
    date: "2026-08-26",
    splitMethod: "equal",
    members: ["Aashita (You)", "Rohan", "Sneha", "Vikram", "Neha"],
    settledMembers: ["Rohan", "Sneha"]
  },
  {
    id: "se-4",
    groupId: "sg-3",
    title: "Monthly Grocery & High-Speed Wi-Fi Bill",
    totalAmount: 4000,
    paidBy: "Priya",
    date: "2026-08-05",
    splitMethod: "equal",
    members: ["Aashita (You)", "Priya"],
    settledMembers: ["Aashita (You)"]
  }
];
