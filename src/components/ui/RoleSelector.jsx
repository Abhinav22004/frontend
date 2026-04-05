import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../contexts/AppContext';
import { ROLES } from '../../utils/constants';

export const RoleSelector = () => {
  const { role, dispatch } = useApp();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const selectorRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectorRef.current && !selectorRef.current.contains(event.target)) {
        setIsExpanded(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const setRole = (newRole) => {
    dispatch({ type: 'SET_ROLE', payload: newRole });
    setIsExpanded(false);
    
    // Show temporary feedback
    const message = newRole === ROLES.ADMIN 
      ? 'Admin mode activated. You can now add, edit, and delete transactions.'
      : 'Viewer mode activated. You can only view transactions.';
    
    showFeedback(message, newRole);
  };

  const showFeedback = (message, newRole) => {
    const toast = document.createElement('div');
    toast.className = `
      fixed bottom-20 right-4 z-50 px-4 py-2 rounded-lg shadow-lg
      transition-all duration-300 transform translate-y-0
      ${newRole === ROLES.ADMIN 
        ? 'bg-blue-600 text-white' 
        : 'bg-gray-700 text-white'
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

  const getRoleIcon = () => {
    if (role === ROLES.ADMIN) {
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      );
    }
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    );
  };

  return (
    <div 
      ref={selectorRef}
      className="fixed bottom-4 right-4 z-50"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {/* Collapsed Button */}
      {!isExpanded && (
        <button
          onClick={() => setIsExpanded(true)}
          className={`
            group relative p-3 rounded-full shadow-lg transition-all duration-200
            ${role === ROLES.ADMIN 
              ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700' 
              : 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800'
            }
            text-white hover:scale-110
          `}
          aria-label="Change role"
        >
          {getRoleIcon()}
          
          {/* Tooltip */}
          {showTooltip && (
            <div className="absolute bottom-full right-0 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap animate-fadeIn">
              {role === ROLES.ADMIN ? 'Admin Mode' : 'Viewer Mode'} - Click to change
            </div>
          )}
        </button>
      )}

      {/* Expanded Panel */}
      {isExpanded && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-200 animate-slideUp">
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-900 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <div className={`
                p-1.5 rounded-lg
                ${role === ROLES.ADMIN 
                  ? 'bg-blue-100 dark:bg-blue-900/30' 
                  : 'bg-gray-100 dark:bg-gray-700'
                }
              `}>
                {getRoleIcon()}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  Access Control
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Current: <span className="font-medium capitalize">{role}</span>
                </p>
              </div>
            </div>
          </div>
          
          {/* Role Options */}
          <div className="p-2 space-y-1">
            {/* Admin Option */}
            <button
              onClick={() => setRole(ROLES.ADMIN)}
              className={`
                w-full px-4 py-3 rounded-lg text-sm font-medium transition-all 
                flex items-center gap-3 group
                ${role === ROLES.ADMIN
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }
              `}
            >
              <div className={`
                p-1.5 rounded-lg transition-all
                ${role === ROLES.ADMIN 
                  ? 'bg-white/20' 
                  : 'bg-gray-100 dark:bg-gray-700 group-hover:bg-gray-200'
                }
              `}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">Admin Mode</p>
                <p className="text-xs opacity-75">Full access: Add, edit & delete transactions</p>
              </div>
              {role === ROLES.ADMIN && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
            
            {/* Viewer Option */}
            <button
              onClick={() => setRole(ROLES.VIEWER)}
              className={`
                w-full px-4 py-3 rounded-lg text-sm font-medium transition-all 
                flex items-center gap-3 group
                ${role === ROLES.VIEWER
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }
              `}
            >
              <div className={`
                p-1.5 rounded-lg transition-all
                ${role === ROLES.VIEWER 
                  ? 'bg-white/20' 
                  : 'bg-gray-100 dark:bg-gray-700 group-hover:bg-gray-200'
                }
              `}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">Viewer Mode</p>
                <p className="text-xs opacity-75">Read-only: View only mode</p>
              </div>
              {role === ROLES.VIEWER && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          </div>
          
          {/* Footer with info */}
          <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              {role === ROLES.ADMIN 
                ? '🔒 You have full administrative privileges'
                : '👁️ You are in read-only mode'}
            </p>
          </div>
          
          {/* Close button */}
          <button
            onClick={() => setIsExpanded(false)}
            className="absolute top-2 right-2 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            aria-label="Close"
          >
            <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* Add CSS animations */}
      <style >{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slideUp {
          animation: slideUp 0.2s ease-out;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
};