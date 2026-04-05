import React from 'react';

export const Card = ({ 
  children, 
  className = '', 
  hover = false, 
  glow = false,
  padding = 'md',
  variant = 'default',
  animated = false,
  onClick = null,
  ...props 
}) => {
  const variants = {
    default: 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700',
    primary: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800',
    success: 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800',
    warning: 'bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800',
    danger: 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800',
    gradient: 'bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900',
    glass: 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm',
    transparent: 'bg-transparent border-0 shadow-none'
  };

  const paddings = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-6',
    xl: 'p-8'
  };

  const hoverEffects = {
    none: '',
    default: 'hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300',
    lift: 'hover:-translate-y-1 hover:shadow-xl transition-all duration-300',
    scale: 'hover:scale-[1.02] transition-transform duration-300',
    glow: 'hover:shadow-blue-500/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300'
  };

  const glowEffects = {
    none: '',
    blue: 'shadow-blue-500/20 ring-1 ring-blue-500/20',
    green: 'shadow-green-500/20 ring-1 ring-green-500/20',
    purple: 'shadow-purple-500/20 ring-1 ring-purple-500/20',
    red: 'shadow-red-500/20 ring-1 ring-red-500/20',
    yellow: 'shadow-yellow-500/20 ring-1 ring-yellow-500/20'
  };

  const animationClasses = animated ? 'transition-all duration-300' : '';
  const cursorClass = onClick ? 'cursor-pointer' : '';
  const hoverClass = hover ? hoverEffects.lift : hoverEffects.none;
  const glowClass = glow ? glowEffects.blue : glowEffects.none;

  return (
    <div
      onClick={onClick}
      className={`
        rounded-xl border
        ${variants[variant]}
        ${paddings[padding]}
        ${hoverClass}
        ${glowClass}
        ${animationClasses}
        ${cursorClass}
        shadow-sm
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};