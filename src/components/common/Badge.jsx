import React from 'react';

export const Badge = ({ 
  children, 
  variant = 'default',
  size = 'md',
  rounded = 'full',
  className = '',
  dot = false,
  removable = false,
  onRemove = null,
  animated = false,
  ...props 
}) => {
  const variants = {
    // Gray/Default
    default: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    // Blue/Primary
    primary: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
    // Green/Success
    success: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300',
    // Yellow/Warning
    warning: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300',
    // Red/Danger
    danger: 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300',
    // Purple
    purple: 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300',
    // Indigo
    indigo: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300',
    // Pink
    pink: 'bg-pink-100 text-pink-700 dark:bg-pink-900/50 dark:text-pink-300',
    // Orange
    orange: 'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300',
    // Cyan
    cyan: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-300',
    // Teal
    teal: 'bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300',
    // Lime
    lime: 'bg-lime-100 text-lime-700 dark:bg-lime-900/50 dark:text-lime-300',
    // Amber
    amber: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300',
    // Sky
    sky: 'bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300',
    // Outline variants
    outline: 'border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300 bg-transparent',
    outlinePrimary: 'border border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400 bg-transparent',
    outlineSuccess: 'border border-green-500 text-green-600 dark:border-green-400 dark:text-green-400 bg-transparent',
    outlineDanger: 'border border-red-500 text-red-600 dark:border-red-400 dark:text-red-400 bg-transparent',
    outlineWarning: 'border border-yellow-500 text-yellow-600 dark:border-yellow-400 dark:text-yellow-400 bg-transparent',
    // Solid variants
    solid: 'bg-blue-600 text-white dark:bg-blue-500 dark:text-white',
    solidSuccess: 'bg-green-600 text-white dark:bg-green-500 dark:text-white',
    solidDanger: 'bg-red-600 text-white dark:bg-red-500 dark:text-white',
    solidWarning: 'bg-yellow-500 text-white dark:bg-yellow-500 dark:text-white',
    solidPurple: 'bg-purple-600 text-white dark:bg-purple-500 dark:text-white',
    solidIndigo: 'bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white',
    solidPink: 'bg-pink-600 text-white dark:bg-pink-500 dark:text-white',
    // Gradient variants
    gradient: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white',
    gradientSuccess: 'bg-gradient-to-r from-green-500 to-teal-500 text-white',
    gradientDanger: 'bg-gradient-to-r from-red-500 to-pink-600 text-white',
    gradientWarning: 'bg-gradient-to-r from-yellow-500 to-orange-600 text-white',
    // Soft variants (lighter background)
    soft: 'bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300',
    softSuccess: 'bg-green-50 text-green-600 dark:bg-green-950/50 dark:text-green-300',
    softDanger: 'bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-300',
    softWarning: 'bg-yellow-50 text-yellow-600 dark:bg-yellow-950/50 dark:text-yellow-300',
  };

  const sizes = {
    xs: 'px-1.5 py-0.5 text-[10px] leading-3',
    sm: 'px-2 py-0.5 text-xs leading-4',
    md: 'px-2.5 py-1 text-sm leading-4',
    lg: 'px-3 py-1.5 text-base leading-5',
    xl: 'px-4 py-2 text-lg leading-6'
  };

  const roundedStyles = {
    none: 'rounded-none',
    sm: 'rounded',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full'
  };

  const animationClasses = animated ? 'transition-all duration-300 hover:scale-105' : '';

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-medium
        ${variants[variant]}
        ${sizes[size]}
        ${roundedStyles[rounded]}
        ${animationClasses}
        ${className}
      `}
      {...props}
    >
      {dot && (
        <span className={`
          w-1.5 h-1.5 rounded-full
          ${variant === 'success' || variant === 'solidSuccess' || variant === 'softSuccess' ? 'bg-green-500' : ''}
          ${variant === 'danger' || variant === 'solidDanger' || variant === 'softDanger' ? 'bg-red-500' : ''}
          ${variant === 'warning' || variant === 'solidWarning' || variant === 'softWarning' ? 'bg-yellow-500' : ''}
          ${variant === 'primary' || variant === 'solid' || variant === 'soft' ? 'bg-blue-500' : ''}
          ${variant === 'purple' || variant === 'solidPurple' ? 'bg-purple-500' : ''}
          ${variant === 'indigo' || variant === 'solidIndigo' ? 'bg-indigo-500' : ''}
          ${variant === 'pink' || variant === 'solidPink' ? 'bg-pink-500' : ''}
          ${variant === 'default' ? 'bg-gray-500' : ''}
          ${variant.includes('outline') ? 'bg-current' : ''}
        `} />
      )}
      {children}
      {removable && (
        <button
          onClick={onRemove}
          className="ml-1 hover:opacity-70 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 rounded-full"
          aria-label="Remove"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  );
};