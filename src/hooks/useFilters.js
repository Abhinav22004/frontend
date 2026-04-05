import { useState, useCallback, useMemo } from 'react';
import { useApp } from '../contexts/AppContext';

export const useFilters = () => {
  const { transactions, filters, dispatch } = useApp();
  const [localFilters, setLocalFilters] = useState(filters);

  const applyFilters = useCallback(() => {
    Object.entries(localFilters).forEach(([key, value]) => {
      dispatch({ type: 'SET_FILTER', payload: { key, value } });
    });
  }, [localFilters, dispatch]);

  const resetFilters = useCallback(() => {
    const defaultFilters = {
      category: 'all',
      search: '',
      dateRange: { start: '', end: '' }
    };
    setLocalFilters(defaultFilters);
    Object.entries(defaultFilters).forEach(([key, value]) => {
      dispatch({ type: 'SET_FILTER', payload: { key, value } });
    });
  }, [dispatch]);

  const setFilter = useCallback((key, value) => {
    setLocalFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const filteredTransactions = useMemo(() => {
    let filtered = [...transactions];
    
    if (filters.category !== 'all') {
      filtered = filtered.filter(t => t.category === filters.category);
    }
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(t => 
        t.category.toLowerCase().includes(searchLower) ||
        t.description?.toLowerCase().includes(searchLower)
      );
    }
    
    if (filters.dateRange.start) {
      filtered = filtered.filter(t => t.date >= filters.dateRange.start);
    }
    if (filters.dateRange.end) {
      filtered = filtered.filter(t => t.date <= filters.dateRange.end);
    }
    
    return filtered;
  }, [transactions, filters]);

  return {
    filters: localFilters,
    setFilter,
    applyFilters,
    resetFilters,
    filteredTransactions,
    hasActiveFilters: filters.category !== 'all' || filters.search || filters.dateRange.start || filters.dateRange.end
  };
};