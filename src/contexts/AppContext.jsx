import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { fetchMockTransactions } from '../utils/mockApi';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ROLES, THEMES } from '../utils/constants';

const AppContext = createContext();

const initialState = {
  transactions: [],
  loading: true,
  role: ROLES.ADMIN,
  theme: THEMES.LIGHT,
  filters: {
    category: 'all',
    dateRange: { start: '', end: '' },
    search: ''
  },
  ui: {
    sidebarOpen: true,
    modalOpen: false,
    editingTransaction: null
  }
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload, loading: false };
    
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? { ...t, ...action.payload.updates } : t
        )
      };
    
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload)
      };
    
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    
    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.payload.key]: action.payload.value }
      };
    
    case 'SET_UI':
      return {
        ...state,
        ui: { ...state.ui, [action.payload.key]: action.payload.value }
      };
    
    default:
      return state;
  }
}

export const AppProvider = ({ children }) => {
  const [savedRole, setSavedRole] = useLocalStorage('role', ROLES.ADMIN);
  const [savedTheme, setSavedTheme] = useLocalStorage('theme', THEMES.LIGHT);
  
  const [state, dispatch] = useReducer(appReducer, {
    ...initialState,
    role: savedRole,
    theme: savedTheme
  });

  useEffect(() => {
    const loadData = async () => {
      const savedTransactions = localStorage.getItem('transactions');
      if (savedTransactions) {
        dispatch({ type: 'SET_TRANSACTIONS', payload: JSON.parse(savedTransactions) });
      } else {
        const data = await fetchMockTransactions();
        dispatch({ type: 'SET_TRANSACTIONS', payload: data });
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (!state.loading) {
      localStorage.setItem('transactions', JSON.stringify(state.transactions));
    }
  }, [state.transactions, state.loading]);

  useEffect(() => {
    setSavedRole(state.role);
  }, [state.role, setSavedRole]);

  useEffect(() => {
    setSavedTheme(state.theme);
    document.documentElement.classList.toggle('dark', state.theme === THEMES.DARK);
  }, [state.theme, setSavedTheme]);

  const value = {
    ...state,
    dispatch
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};