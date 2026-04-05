import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../common/Button';
import { exportToCSV, exportToJSON } from '../../utils/exportData';
import { useApp } from '../../contexts/AppContext';

export const ExportButton = ({ 
  variant = 'outline',
  size = 'md',
  className = '',
  onExportStart,
  onExportComplete,
  ...props 
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const { transactions, filters } = useApp();

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target) &&
          buttonRef.current && !buttonRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };
    
    // Close on escape key
    const handleEscKey = (event) => {
      if (event.key === 'Escape' && showMenu) {
        setShowMenu(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscKey);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [showMenu]);

  const getFilteredData = () => {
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
    
    if (filters.dateRange?.start) {
      filtered = filtered.filter(t => t.date >= filters.dateRange.start);
    }
    if (filters.dateRange?.end) {
      filtered = filtered.filter(t => t.date <= filters.dateRange.end);
    }
    
    return filtered;
  };

  const handleExport = async (format) => {
    try {
      setIsExporting(true);
      if (onExportStart) onExportStart();
      
      const data = getFilteredData();
      const filename = `transactions_${new Date().toISOString().slice(0, 10)}`;
      
      // Simulate export delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (format === 'csv') {
        exportToCSV(data, filename);
      } else if (format === 'json') {
        exportToJSON(data, filename);
      }
      
      if (onExportComplete) onExportComplete();
      
      // Show success feedback
      showTemporaryMessage(`Successfully exported ${data.length} transactions as ${format.toUpperCase()}`);
      
    } catch (error) {
      console.error('Export failed:', error);
      showTemporaryMessage('Export failed. Please try again.', 'error');
    } finally {
      setIsExporting(false);
      setShowMenu(false);
    }
  };

  const showTemporaryMessage = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `
      fixed bottom-4 right-4 z-50 px-4 py-2 rounded-lg shadow-lg
      transition-all duration-300 transform translate-y-0
      ${type === 'success' 
        ? 'bg-green-500 text-white' 
        : 'bg-red-500 text-white'
      }
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };

  const getExportStats = () => {
    const data = getFilteredData();
    const totalAmount = data.reduce((sum, t) => sum + t.amount, 0);
    return { count: data.length, totalAmount };
  };

  const stats = getExportStats();

  return (
    <div className="relative inline-block">
      <Button
        ref={buttonRef}
        variant={variant}
        size={size}
        onClick={() => setShowMenu(!showMenu)}
        className={`gap-2 ${className}`}
        disabled={isExporting}
        {...props}
      >
        {isExporting ? (
          <>
            <svg className="animate-spin w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Exporting...
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export
          </>
        )}
      </Button>

      {/* Dropdown Menu */}
      {showMenu && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)} />
          
          {/* Menu */}
          <div 
            ref={menuRef}
            className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50 transition-all duration-200 animate-slideDown"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                Export Data
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {stats.count} transactions • Total: ₹{stats.totalAmount.toLocaleString()}
              </p>
            </div>
            
            {/* Export Options */}
            <div className="py-1">
              <button
                onClick={() => handleExport('csv')}
                disabled={isExporting || stats.count === 0}
                className="w-full px-4 py-2.5 text-left hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-3 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <div className="flex-1">
                  <p className="font-medium">CSV File</p>
                  <p className="text-xs text-gray-500">Compatible with Excel, Google Sheets</p>
                </div>
              </button>
              
              <button
                onClick={() => handleExport('json')}
                disabled={isExporting || stats.count === 0}
                className="w-full px-4 py-2.5 text-left hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-3 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                <div className="flex-1">
                  <p className="font-medium">JSON File</p>
                  <p className="text-xs text-gray-500">Developer-friendly format</p>
                </div>
              </button>
            </div>
            
            {/* Divider */}
            <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
            
            {/* Additional Options */}
            <div className="py-1">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(JSON.stringify(getFilteredData(), null, 2));
                  showTemporaryMessage('Copied to clipboard!');
                  setShowMenu(false);
                }}
                disabled={stats.count === 0}
                className="w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-3 text-sm transition-colors"
              >
                <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
                Copy to Clipboard
              </button>
            </div>
            
            {/* Footer */}
            {stats.count === 0 && (
              <div className="px-4 py-3 bg-yellow-50 dark:bg-yellow-900/20 border-t border-yellow-200 dark:border-yellow-800">
                <p className="text-xs text-yellow-700 dark:text-yellow-400">
                  No data to export. Please adjust your filters.
                </p>
              </div>
            )}
          </div>
        </>
      )}

      {/* Add CSS animations */}
      <style>{`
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
        
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.2s ease-out;
        }
        
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
};