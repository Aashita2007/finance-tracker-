import React, { createContext, useContext, useState } from 'react';
import { initialUserData } from '../data/mockData';
import { readStorageJSON, writeStorageJSON } from '../utils/helpers';

const AuthContext = createContext();

export const getUserNamespace = (email) => {
  const clean = (email || 'guest').trim().toLowerCase();
  return clean.replace(/[^a-z0-9@._-]/g, '_');
};

export const getScopedKey = (namespace, key) => `fintrack_u_${namespace}_${key}`;

const FINANCE_COLLECTION_KEYS = [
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

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => readStorageJSON('fintrack_user', initialUserData));

  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    readStorageJSON('fintrack_auth', true)
  );

  // Incremented on auth transitions (login/register) so FinanceProvider reloads cleanly
  const [sessionVersion, setSessionVersion] = useState(0);

  const login = (email, password) => {
    const cleanEmail = (email || user.email || 'aashita@example.com').trim();
    const ns = getUserNamespace(cleanEmail);
    const savedUsers = readStorageJSON('fintrack_users_map', {});
    const existingProfile = savedUsers[ns];

    const newUser = existingProfile || {
      ...initialUserData,
      email: cleanEmail,
      name: cleanEmail.split('@')[0] || 'User',
      monthlyIncome: cleanEmail.toLowerCase() === initialUserData.email.toLowerCase() ? initialUserData.monthlyIncome : 0
    };

    // If a brand new non-demo email logs in directly without registering first, start empty
    const initKey = getScopedKey(ns, 'initialized');
    if (
      cleanEmail.toLowerCase() !== initialUserData.email.toLowerCase() &&
      localStorage.getItem(initKey) === null
    ) {
      FINANCE_COLLECTION_KEYS.forEach((colKey) => {
        writeStorageJSON(getScopedKey(ns, colKey), []);
      });
      writeStorageJSON(initKey, true);
    }

    setUser(newUser);
    setIsAuthenticated(true);
    writeStorageJSON('fintrack_user', newUser);
    writeStorageJSON('fintrack_auth', true);
    setSessionVersion((v) => v + 1);
    return true;
  };

  const register = (userData) => {
    const cleanEmail = (userData.email || `user_${Date.now()}@example.com`).trim();
    const ns = getUserNamespace(cleanEmail);

    const newUser = {
      name: (userData.fullName || 'New User').trim(),
      email: cleanEmail,
      currency: userData.currency || '₹',
      monthlyIncome: Number(userData.monthlyIncome) || 0,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80'
    };

    // Save user profile in user map
    const savedUsers = readStorageJSON('fintrack_users_map', {});
    savedUsers[ns] = newUser;
    writeStorageJSON('fintrack_users_map', savedUsers);

    // Every new signup starts with completely empty / zero-balance financial records
    FINANCE_COLLECTION_KEYS.forEach((colKey) => {
      writeStorageJSON(getScopedKey(ns, colKey), []);
    });
    writeStorageJSON(getScopedKey(ns, 'initialized'), true);

    setUser(newUser);
    setIsAuthenticated(true);
    writeStorageJSON('fintrack_user', newUser);
    writeStorageJSON('fintrack_auth', true);
    setSessionVersion((v) => v + 1);
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    writeStorageJSON('fintrack_auth', false);
  };

  const updateUserProfile = (updatedData) => {
    const oldNs = getUserNamespace(user?.email);
    const newUser = { ...user, ...updatedData };
    const newNs = getUserNamespace(newUser.email);

    // Preserve user's finance collections if email namespace changes
    if (oldNs !== newNs) {
      [...FINANCE_COLLECTION_KEYS, 'initialized'].forEach((colKey) => {
        const existing = readStorageJSON(getScopedKey(oldNs, colKey), null);
        if (existing !== null && localStorage.getItem(getScopedKey(newNs, colKey)) === null) {
          writeStorageJSON(getScopedKey(newNs, colKey), existing);
        }
      });
    }

    const savedUsers = readStorageJSON('fintrack_users_map', {});
    savedUsers[newNs] = newUser;
    writeStorageJSON('fintrack_users_map', savedUsers);
    setUser(newUser);
    writeStorageJSON('fintrack_user', newUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        sessionVersion,
        login,
        register,
        logout,
        updateUserProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
