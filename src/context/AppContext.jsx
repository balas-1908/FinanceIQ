import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { mockTransactions, generateId } from '../data/mockData';

// ---- Initial State ----
const loadFromStorage = (key, fallback) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch { return fallback; }
};

const initialState = {
  transactions: loadFromStorage('fd_transactions', mockTransactions),
  role: loadFromStorage('fd_role', 'admin'), // 'admin' | 'viewer'
  filters: {
    search: '',
    type: 'all',       // 'all' | 'income' | 'expense'
    category: 'all',
    sortBy: 'date',    // 'date' | 'amount'
    sortDir: 'desc',   // 'asc' | 'desc'
    dateFrom: '',
    dateTo: '',
  },
  activeTab: 'dashboard', // 'dashboard' | 'transactions' | 'insights'
};

// ---- Reducer ----
const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };

    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };

    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };

    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case 'RESET_FILTERS':
      return { ...state, filters: initialState.filters };

    case 'SET_TAB':
      return { ...state, activeTab: action.payload };

    case 'RESET_DATA':
      return { ...state, transactions: mockTransactions };

    default:
      return state;
  }
};

// ---- Context ----
const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Persist to localStorage on change
  useEffect(() => {
    localStorage.setItem('fd_transactions', JSON.stringify(state.transactions));
  }, [state.transactions]);

  useEffect(() => {
    localStorage.setItem('fd_role', state.role);
  }, [state.role]);

  // Derived: filtered + sorted transactions
  const filteredTransactions = React.useMemo(() => {
    const { search, type, category, sortBy, sortDir, dateFrom, dateTo } = state.filters;
    let result = [...state.transactions];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(t => t.description.toLowerCase().includes(q));
    }
    if (type !== 'all') result = result.filter(t => t.type === type);
    if (category !== 'all') result = result.filter(t => t.category === category);
    if (dateFrom) result = result.filter(t => t.date >= dateFrom);
    if (dateTo)   result = result.filter(t => t.date <= dateTo);

    result.sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'date') cmp = a.date.localeCompare(b.date);
      if (sortBy === 'amount') cmp = a.amount - b.amount;
      return sortDir === 'desc' ? -cmp : cmp;
    });

    return result;
  }, [state.transactions, state.filters]);

  // Derived: summary stats
  const summary = React.useMemo(() => {
    const now = new Date(2026, 3, 2);
    const currMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const prevMonth = `${now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear()}-${String(now.getMonth() === 0 ? 12 : now.getMonth()).padStart(2, '0')}`;

    const currTxns = state.transactions.filter(t => t.date.startsWith(currMonth));
    const prevTxns = state.transactions.filter(t => t.date.startsWith(prevMonth));

    const calcIncome  = (txns) => txns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const calcExpense = (txns) => txns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

    const income   = calcIncome(currTxns);
    const expenses = calcExpense(currTxns);
    const balance  = state.transactions.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0);
    const savings  = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;

    const prevIncome   = calcIncome(prevTxns);
    const prevExpenses = calcExpense(prevTxns);

    // Category breakdown (all time expenses)
    const categoryMap = {};
    state.transactions.filter(t => t.type === 'expense').forEach(t => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    });

    // Monthly trend (last 6 months)
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleString('default', { month: 'short' });
      const mTxns = state.transactions.filter(t => t.date.startsWith(key));
      months.push({
        month: label,
        income: calcIncome(mTxns),
        expenses: calcExpense(mTxns),
        net: calcIncome(mTxns) - calcExpense(mTxns),
      });
    }

    return {
      balance, income, expenses, savings,
      prevIncome, prevExpenses,
      categoryBreakdown: categoryMap,
      monthlyTrend: months,
    };
  }, [state.transactions]);

  const actions = {
    setRole: (role) => dispatch({ type: 'SET_ROLE', payload: role }),
    addTransaction: (txn) => dispatch({ type: 'ADD_TRANSACTION', payload: { ...txn, id: generateId() } }),
    updateTransaction: (txn) => dispatch({ type: 'UPDATE_TRANSACTION', payload: txn }),
    deleteTransaction: (id) => dispatch({ type: 'DELETE_TRANSACTION', payload: id }),
    setFilter: (filters) => dispatch({ type: 'SET_FILTER', payload: filters }),
    resetFilters: () => dispatch({ type: 'RESET_FILTERS' }),
    setTab: (tab) => dispatch({ type: 'SET_TAB', payload: tab }),
    resetData: () => dispatch({ type: 'RESET_DATA' }),
  };

  return (
    <AppContext.Provider value={{ state, filteredTransactions, summary, ...actions }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
