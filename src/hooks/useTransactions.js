import { useState, useCallback } from 'react';
import { useApp } from '../contexts/AppContext';

export const useTransactions = () => {
  const { transactions, dispatch } = useApp();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addTransaction = useCallback(async (transactionData) => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newTransaction = {
        ...transactionData,
        id: Date.now().toString(),
        date: transactionData.date || new Date().toISOString().slice(0, 10)
      };
      
      dispatch({ type: 'ADD_TRANSACTION', payload: newTransaction });
      return newTransaction;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  const updateTransaction = useCallback(async (id, updates) => {
    setLoading(true);
    setError(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      dispatch({ type: 'UPDATE_TRANSACTION', payload: { id, updates } });
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  const deleteTransaction = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  const getTransactionById = useCallback((id) => {
    return transactions.find(t => t.id === id);
  }, [transactions]);

  const getTransactionsByCategory = useCallback((category) => {
    return transactions.filter(t => t.category === category);
  }, [transactions]);

  const getTransactionsByDateRange = useCallback((startDate, endDate) => {
    return transactions.filter(t => t.date >= startDate && t.date <= endDate);
  }, [transactions]);

  return {
    transactions,
    loading,
    error,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getTransactionById,
    getTransactionsByCategory,
    getTransactionsByDateRange
  };
};