export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatDate = (date, format = 'PPP') => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const getMonthKey = (date) => {
  return date.slice(0, 7);
};

export const getCategoryTotals = (transactions) => {
  return transactions.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});
};

export const getMonthlyData = (transactions) => {
  const monthlyMap = transactions.reduce((acc, t) => {
    const month = getMonthKey(t.date);
    acc[month] = (acc[month] || 0) + t.amount;
    return acc;
  }, {});
  
  return Object.entries(monthlyMap)
    .map(([month, amount]) => ({ month, amount }))
    .sort((a, b) => a.month.localeCompare(b.month));
};

export const calculateTrend = (current, previous) => {
  if (!previous) return 0;
  return ((current - previous) / previous) * 100;
};

export const getSpendingInsights = (transactions, highestCategory) => {
  const insights = [];
  
  if (highestCategory) {
    insights.push({
      type: 'warning',
      message: `Your highest spending is on ${highestCategory[0]} at ${formatCurrency(highestCategory[1])}`,
      suggestion: `Consider setting a budget for ${highestCategory[0]} to optimize spending`
    });
  }
  
  const totalSpending = transactions.reduce((sum, t) => sum + t.amount, 0);
  const avgTransaction = totalSpending / (transactions.length || 1);
  
  if (avgTransaction > 5000) {
    insights.push({
      type: 'info',
      message: `Your average transaction amount is ${formatCurrency(avgTransaction)}`,
      suggestion: 'Look for opportunities to reduce high-value expenses'
    });
  }
  
  return insights;
};