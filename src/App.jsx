import React, { useState, useMemo } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import { Layout } from './components/layout/Layout';
import { StatCard } from './components/dashboard/StatCard';
import { SpendingChart } from './components/dashboard/SpendingChart';
import { CategoryPieChart } from './components/dashboard/CategoryPieChart';
import { TransactionTable } from './components/dashboard/TransactionTable';
import { FilterBar } from './components/dashboard/FilterBar';
import { TransactionForm } from './components/transactions/TransactionForm';
import { formatCurrency, getMonthlyData, getCategoryTotals, calculateTrend } from './utils/helpers';
import { Wallet, TrendingUp, PieChart, Calendar, Plus } from 'lucide-react';
import { Button } from './components/common/Button';
import { AnimatePresence } from 'framer-motion';

const DashboardContent = () => {
  const { transactions, filters, dispatch, role } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    let filtered = [...transactions];
    
    if (filters.category !== 'all') {
      filtered = filtered.filter(t => t.category === filters.category);
    }
    
    if (filters.search) {
      filtered = filtered.filter(t => 
        t.category.toLowerCase().includes(filters.search.toLowerCase()) ||
        t.description?.toLowerCase().includes(filters.search.toLowerCase())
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

  // Calculations
  const totalSpending = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);
  const avgTransaction = totalSpending / (filteredTransactions.length || 1);
  const categoryTotals = getCategoryTotals(filteredTransactions);
  const highestCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  const monthlyData = getMonthlyData(filteredTransactions);
  const pieData = Object.entries(categoryTotals).map(([name, value]) => ({ name, value }));
  
  const lastTwoMonths = getMonthlyData(transactions).slice(-2);
  const trend = lastTwoMonths.length === 2 
    ? calculateTrend(lastTwoMonths[1].amount, lastTwoMonths[0].amount)
    : 0;

  const handleAddTransaction = (transaction) => {
    if (transaction.id) {
      dispatch({
        type: 'UPDATE_TRANSACTION',
        payload: { id: transaction.id, updates: transaction }
      });
    } else {
      dispatch({
        type: 'ADD_TRANSACTION',
        payload: { ...transaction, id: Date.now().toString() }
      });
    }
  };

  const handleDeleteTransaction = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    }
  };

  return (
    <>
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex justify-end">
          {role === 'admin' && (
            <Button onClick={() => setShowForm(true)} className="gap-2">
              <Plus className="w-4 h-4" />
              Add Transaction
            </Button>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            title="Total Spending"
            value={formatCurrency(totalSpending)}
            icon={<Wallet className="w-5 h-5" />}
            trend={Math.round(trend)}
            color="primary"
          />
          <StatCard
            title="Highest Category"
            value={highestCategory ? highestCategory[0] : 'N/A'}
            icon={<TrendingUp className="w-5 h-5" />}
            color="warning"
          />
          <StatCard
            title="Average Transaction"
            value={formatCurrency(avgTransaction)}
            icon={<PieChart className="w-5 h-5" />}
            color="success"
          />
          <StatCard
            title="Transactions"
            value={filteredTransactions.length.toString()}
            icon={<Calendar className="w-5 h-5" />}
            color="danger"
          />
        </div>

        {/* Filters */}
        <FilterBar />

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          <SpendingChart data={monthlyData} />
          <CategoryPieChart data={pieData} />
        </div>

        {/* Transactions Table */}
        <TransactionTable
          transactions={filteredTransactions}
          onEdit={setEditingTransaction}
          onDelete={handleDeleteTransaction}
        />
      </div>

      {/* Forms */}
      <AnimatePresence>
        {showForm && (
          <TransactionForm
            isOpen={showForm}
            onClose={() => setShowForm(false)}
            onSave={handleAddTransaction}
          />
        )}
        {editingTransaction && (
          <TransactionForm
            isOpen={!!editingTransaction}
            onClose={() => setEditingTransaction(null)}
            editingTransaction={editingTransaction}
            onSave={handleAddTransaction}
          />
        )}
      </AnimatePresence>
    </>
  );
};

function App() {
  return (
    <AppProvider>
      <Layout>
        <DashboardContent />
      </Layout>
    </AppProvider>
  );
}

export default App;