import React, { useState, useEffect } from 'react';

export const LoadingSpinner = ({ 
  size = 'md', 
  fullScreen = false,
  text = 'Loading...',
  showText = true,
  variant = 'primary',
  className = '',
  ...props 
}) => {
  const sizes = {
    xs: 'w-4 h-4 border-2',
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4',
    xl: 'w-20 h-20 border-4'
  };

  const variants = {
    primary: 'border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400',
    success: 'border-green-200 dark:border-green-800 border-t-green-600 dark:border-t-green-400',
    danger: 'border-red-200 dark:border-red-800 border-t-red-600 dark:border-t-red-400',
    warning: 'border-yellow-200 dark:border-yellow-800 border-t-yellow-600 dark:border-t-yellow-400',
    purple: 'border-purple-200 dark:border-purple-800 border-t-purple-600 dark:border-t-purple-400',
    white: 'border-white/30 border-t-white'
  };

  const spinner = (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`} {...props}>
      <div
        className={`
          ${sizes[size]}
          ${variants[variant]}
          rounded-full
          animate-spin
        `}
        style={{
          animation: 'spin 0.8s linear infinite'
        }}
      />
      {showText && (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50">
        {spinner}
      </div>
    );
  }

  return spinner;
};

// Add keyframes to your global CSS or use style tag
// If using Tailwind, add to your globals.css:
/*
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.animate-spin {
  animation: spin 1s linear infinite;
}
*/