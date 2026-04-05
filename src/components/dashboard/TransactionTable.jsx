import React, { useState } from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { useApp } from '../../contexts/AppContext';
import { formatCurrency, formatDate } from '../../utils/helpers';

export const TransactionTable = ({ transactions, onEdit, onDelete }) => {
  const { role } = useApp();
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [expandedRow, setExpandedRow] = useState(null);
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSelectRow = (id) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedRows.size === sortedTransactions.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(sortedTransactions.map(t => t.id)));
    }
  };

  const sortedTransactions = [...transactions].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];
    
    if (sortField === 'amount') {
      aVal = Number(aVal);
      bVal = Number(bVal);
    }
    
    if (sortField === 'date') {
      aVal = new Date(aVal);
      bVal = new Date(bVal);
    }
    
    if (sortDirection === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const SortIcon = ({ field }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? 
      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg> : 
      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>;
  };

  const getCategoryColor = (category) => {
    const colors = {
      Food: 'success',
      Travel: 'primary',
      Shopping: 'purple',
      Bills: 'warning',
      Entertainment: 'pink',
      Healthcare: 'teal',
      Education: 'indigo',
      Other: 'default'
    };
    return colors[category] || 'default';
  };

  if (transactions.length === 0) {
    return (
      <Card className="p-12">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No transactions found
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            {role === 'admin' 
              ? 'Click the "Add Transaction" button to get started'
              : 'No transactions available for the selected filters'}
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      {/* Table Header with Selection */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
            <tr>
              {role === 'admin' && (
                <th className="px-4 py-4 w-10">
                  <input
                    type="checkbox"
                    checked={selectedRows.size === sortedTransactions.length && sortedTransactions.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
              )}
              <th 
                onClick={() => handleSort('category')}
                className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:text-gray-900 dark:hover:text-white group"
              >
                <div className="flex items-center gap-1">
                  Category 
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <SortIcon field="category" />
                  </span>
                </div>
              </th>
              <th 
                onClick={() => handleSort('amount')}
                className="px-6 py-4 text-right text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:text-gray-900 dark:hover:text-white group"
              >
                <div className="flex items-center justify-end gap-1">
                  Amount 
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <SortIcon field="amount" />
                  </span>
                </div>
              </th>
              <th 
                onClick={() => handleSort('date')}
                className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:text-gray-900 dark:hover:text-white group"
              >
                <div className="flex items-center gap-1">
                  Date 
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <SortIcon field="date" />
                  </span>
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                Description
              </th>
              {role === 'admin' && (
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {sortedTransactions.map((transaction, index) => (
              <React.Fragment key={transaction.id}>
                <tr 
                  className={`
                    hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200
                    ${expandedRow === transaction.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''}
                    cursor-pointer
                  `}
                  onClick={() => setExpandedRow(expandedRow === transaction.id ? null : transaction.id)}
                  style={{
                    animation: `fadeInUp 0.3s ease-out ${index * 0.05}s both`
                  }}
                >
                  {role === 'admin' && (
                    <td className="px-4 py-4" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedRows.has(transaction.id)}
                        onChange={() => handleSelectRow(transaction.id)}
                        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                  )}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={getCategoryColor(transaction.category)}>
                      {transaction.category}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                    {formatDate(transaction.date)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400 max-w-xs truncate">
                    {transaction.description || '—'}
                  </td>
                  {role === 'admin' && (
                    <td className="px-6 py-4 whitespace-nowrap text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEdit(transaction)}
                          className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onDelete(transaction.id)}
                          className="p-1 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </Button>
                      </div>
                    </td>
                  )}
                </tr>
                
                {/* Expanded Row Details */}
                {expandedRow === transaction.id && (
                  <tr className="bg-gray-50 dark:bg-gray-800/30">
                    <td colSpan={role === 'admin' ? 6 : 5} className="px-6 py-4">
                      <div className="space-y-2 animate-slideDown">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Transaction ID</p>
                            <p className="text-sm text-gray-900 dark:text-white font-mono">{transaction.id}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Date & Time</p>
                            <p className="text-sm text-gray-900 dark:text-white">
                              {new Date(transaction.date).toLocaleString()}
                            </p>
                          </div>
                          {transaction.description && (
                            <div className="col-span-2">
                              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Description</p>
                              <p className="text-sm text-gray-900 dark:text-white">{transaction.description}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Table Footer with Pagination */}
      <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <div className="flex items-center gap-4">
            <span className="text-gray-600 dark:text-gray-400">
              Showing <span className="font-semibold text-gray-900 dark:text-white">{sortedTransactions.length}</span> of{' '}
              <span className="font-semibold text-gray-900 dark:text-white">{transactions.length}</span> transactions
            </span>
            {selectedRows.size > 0 && (
              <span className="text-blue-600 dark:text-blue-400">
                {selectedRows.size} selected
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-gray-600 dark:text-gray-400">
              Total:{' '}
              <span className="font-semibold text-gray-900 dark:text-white">
                {formatCurrency(transactions.reduce((sum, t) => sum + t.amount, 0))}
              </span>
            </div>
            
            {selectedRows.size > 0 && role === 'admin' && (
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  if (window.confirm(`Delete ${selectedRows.size} selected transactions?`)) {
                    selectedRows.forEach(id => onDelete(id));
                    setSelectedRows(new Set());
                  }
                }}
              >
                Delete Selected
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Add CSS animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </Card>
  );
};