import React, { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import { THEMES } from '../../utils/constants';

export const ThemeToggle = () => {
  const { theme, dispatch } = useApp();
  const [showTooltip, setShowTooltip] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const toggleTheme = () => {
    const newTheme = theme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
    dispatch({ type: 'SET_THEME', payload: newTheme });
    
    // Show feedback toast
    showThemeFeedback(newTheme);
  };

  const showThemeFeedback = (newTheme) => {
    const toast = document.createElement('div');
    toast.className = `
      fixed bottom-32 left-4 z-50 px-3 py-1.5 rounded-lg shadow-lg text-xs
      transition-all duration-300 transform translate-y-0
      ${newTheme === THEMES.DARK 
        ? 'bg-gray-800 text-white' 
        : 'bg-white text-gray-800 border border-gray-200'
      }
    `;
    toast.textContent = `${newTheme === THEMES.DARK ? '🌙 Dark' : '☀️ Light'} mode activated`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      setTimeout(() => toast.remove(), 300);
    }, 1500);
  };

  // Get current theme icon and color
  const isDark = theme === THEMES.DARK;
  
  return (
    <div className="fixed bottom-20 left-4 z-50">
      <button
        onClick={toggleTheme}
        onMouseEnter={() => {
          setIsHovered(true);
          setShowTooltip(true);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          setShowTooltip(false);
        }}
        className={`
          group relative p-3 rounded-full shadow-lg 
          transition-all duration-300 ease-out
          ${isDark 
            ? 'bg-gray-800 hover:bg-gray-700 border-gray-700' 
            : 'bg-white hover:bg-gray-50 border-gray-200'
          }
          border hover:shadow-xl
          ${isHovered ? 'scale-110' : 'scale-100'}
        `}
        aria-label="Toggle theme"
      >
        {/* Animated icon container */}
        <div className="relative w-5 h-5">
          {isDark ? (
            // Sun icon for dark mode (click to switch to light)
            <svg 
              className="w-5 h-5 text-yellow-400 absolute inset-0 transition-all duration-300"
              style={{ 
                transform: isHovered ? 'rotate(90deg)' : 'rotate(0deg)',
                opacity: 1
              }}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            // Moon icon for light mode (click to switch to dark)
            <svg 
              className="w-5 h-5 text-gray-700 absolute inset-0 transition-all duration-300"
              style={{ 
                transform: isHovered ? 'rotate(-20deg)' : 'rotate(0deg)',
                opacity: 1
              }}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </div>
        
        {/* Ripple effect on click */}
        <span className="absolute inset-0 rounded-full bg-current opacity-0 transition-all duration-300 group-active:opacity-20"></span>
        
        {/* Tooltip */}
        {showTooltip && (
          <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap animate-fadeIn z-50">
            Switch to {isDark ? 'Light' : 'Dark'} mode
          </div>
        )}
      </button>
      
      {/* Theme indicator badge */}
      <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-500 border-2 border-white dark:border-gray-800 animate-pulse"></div>
    </div>
  );
};