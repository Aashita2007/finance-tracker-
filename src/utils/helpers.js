export const calculateBudgetStatus = (spent, allocated) => {
  if (!allocated || allocated <= 0) return { percent: 0, status: "safe", badgeColor: "bg-sage/20 text-sage" };
  const percent = Math.min(Math.round((spent / allocated) * 100), 100);
  let status = "safe";
  let badgeColor = "bg-[#202B36] text-[#FFFFFF] border border-[#6C7A89]/45 text-[#CBD5E1]";
  
  if (percent >= 100) {
    status = "exceeded";
    badgeColor = "bg-rose-500/15 text-rose-300";
  } else if (percent >= 80) {
    status = "warning";
    badgeColor = "bg-amber-500/15 text-amber-300";
  }

  return { percent, status, badgeColor };
};

export const calculateGoalProgress = (saved, target) => {
  if (!target || target <= 0) return 0;
  return Math.min(Math.round((saved / target) * 100), 100);
};

export const filterTransactions = (transactions, { search = "", category = "All", paymentMethod = "All", type = "All" }) => {
  return transactions.filter(t => {
    const matchesSearch = !search || 
      t.description.toLowerCase().includes(search.toLowerCase()) || 
      t.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || t.category === category;
    const matchesPayment = paymentMethod === "All" || t.paymentMethod === paymentMethod;
    const matchesType = type === "All" || t.type === type;
    return matchesSearch && matchesCategory && matchesPayment && matchesType;
  });
};

/**
 * Safely read and parse a JSON value from localStorage without throwing on corrupted data.
 */
export const readStorageJSON = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    if (saved === null || saved === 'undefined') return fallback;
    const parsed = JSON.parse(saved);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

/**
 * Safely serialize and write a JSON value to localStorage.
 */
export const writeStorageJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or restricted-mode errors so UI stays responsive
  }
};

const FULL_MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

/**
 * Formats a Date into "Month YYYY", e.g. "December 2026".
 */
export const getCurrentMonthLabel = (referenceDate = new Date()) => {
  return `${FULL_MONTH_NAMES[referenceDate.getMonth()]} ${referenceDate.getFullYear()}`;
};

/**
 * Returns every month from January 2026 up through the current month (newest first),
 * automatically including new months as the calendar advances.
 */
export const getMonthsSinceJan2026 = (referenceDate = new Date()) => {
  const startYear = 2026;
  const startMonth = 0; // January
  const endYear = Math.max(startYear, referenceDate.getFullYear());
  const endMonth =
    referenceDate.getFullYear() < startYear ? 0 : referenceDate.getMonth();

  const months = [];
  let y = startYear;
  let m = startMonth;

  while (y < endYear || (y === endYear && m <= endMonth)) {
    months.push(`${FULL_MONTH_NAMES[m]} ${y}`);
    m += 1;
    if (m > 11) {
      m = 0;
      y += 1;
    }
  }

  return months.reverse();
};

/**
 * Reads an image File and resolves with a base64 Data URL (validating type and max size).
 */
export const readImageFileAsDataUrl = (file, maxSizeMB = 2) => {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file selected.'));
      return;
    }
    if (!file.type || !file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (PNG, JPG, WEBP).'));
      return;
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      reject(new Error(`Image size must be under ${maxSizeMB}MB.`));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read the image file.'));
    reader.readAsDataURL(file);
  });
};
