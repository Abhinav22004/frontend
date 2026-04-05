import React from 'react';

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  icon = null,
  loading = false,
  fullWidth = false,
  ...props 
}) => {
  const variants = {
    // Blue theme
    primary: 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white shadow-sm hover:shadow',
    // Purple theme
    purple: 'bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white shadow-sm hover:shadow',
    // Indigo theme
    indigo: 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white shadow-sm hover:shadow',
    // Gray theme
    secondary: 'bg-gray-600 hover:bg-gray-700 active:bg-gray-800 text-white',
    // Outline style
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 active:bg-blue-100 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-950',
    // Danger/Delete
    danger: 'bg-red-600 hover:bg-red-700 active:bg-red-800 text-white shadow-sm hover:shadow',
    // Success/Approve
    success: 'bg-green-600 hover:bg-green-700 active:bg-green-800 text-white shadow-sm hover:shadow',
    // Warning/Caution
    warning: 'bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white',
    // Info/Neutral
    info: 'bg-cyan-600 hover:bg-cyan-700 active:bg-cyan-800 text-white',
    // Dark mode
    dark: 'bg-gray-800 hover:bg-gray-900 active:bg-gray-950 text-white dark:bg-gray-700 dark:hover:bg-gray-600',
    // Light mode
    light: 'bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-800 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-200',
    // Ghost/Transparent
    ghost: 'hover:bg-gray-100 active:bg-gray-200 text-gray-700 dark:hover:bg-gray-800 dark:text-gray-300',
    // Link style
    link: 'text-blue-600 hover:text-blue-700 underline-offset-2 hover:underline dark:text-blue-400'
  };

  const sizes = {
    xs: 'px-2.5 py-1.5 text-xs',
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg'
  };

  const baseStyles = `
    rounded-lg font-medium
    transition-all duration-200
    flex items-center justify-center gap-2
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
    disabled:opacity-50 disabled:cursor-not-allowed
    ${!disabled && !loading ? 'cursor-pointer transform hover:scale-105 active:scale-95' : ''}
    ${fullWidth ? 'w-full' : ''}
  `;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${baseStyles}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {icon && <span className="w-4 h-4">{icon}</span>}
      {children}
    </button>
  );
};