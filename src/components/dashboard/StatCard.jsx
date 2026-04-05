import React from 'react';
import { Card } from '../common/Card';

export const StatCard = ({ 
  title, 
  value, 
  icon, 
  trend, 
  trendLabel = '',
  color = 'primary',
  subtitle = null,
  loading = false,
  onClick = null,
  className = '',
  ...props 
}) => {
  const colorClasses = {
    primary: {
      bg: 'from-blue-500 to-blue-600',
      light: 'bg-blue-100 dark:bg-blue-900/30',
      text: 'text-blue-600 dark:text-blue-400',
      bar: 'from-blue-500 to-blue-600'
    },
    success: {
      bg: 'from-green-500 to-green-600',
      light: 'bg-green-100 dark:bg-green-900/30',
      text: 'text-green-600 dark:text-green-400',
      bar: 'from-green-500 to-green-600'
    },
    warning: {
      bg: 'from-yellow-500 to-yellow-600',
      light: 'bg-yellow-100 dark:bg-yellow-900/30',
      text: 'text-yellow-600 dark:text-yellow-400',
      bar: 'from-yellow-500 to-yellow-600'
    },
    danger: {
      bg: 'from-red-500 to-red-600',
      light: 'bg-red-100 dark:bg-red-900/30',
      text: 'text-red-600 dark:text-red-400',
      bar: 'from-red-500 to-red-600'
    },
    purple: {
      bg: 'from-purple-500 to-purple-600',
      light: 'bg-purple-100 dark:bg-purple-900/30',
      text: 'text-purple-600 dark:text-purple-400',
      bar: 'from-purple-500 to-purple-600'
    },
    indigo: {
      bg: 'from-indigo-500 to-indigo-600',
      light: 'bg-indigo-100 dark:bg-indigo-900/30',
      text: 'text-indigo-600 dark:text-indigo-400',
      bar: 'from-indigo-500 to-indigo-600'
    },
    teal: {
      bg: 'from-teal-500 to-teal-600',
      light: 'bg-teal-100 dark:bg-teal-900/30',
      text: 'text-teal-600 dark:text-teal-400',
      bar: 'from-teal-500 to-teal-600'
    }
  };

  const getTrendColor = (trendValue) => {
    if (trendValue > 0) return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30';
    if (trendValue < 0) return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30';
    return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800';
  };

  const getTrendIcon = (trendValue) => {
    if (trendValue > 0) return '↑';
    if (trendValue < 0) return '↓';
    return '→';
  };

  if (loading) {
    return (
      <Card className="overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
            <div className="w-16 h-8 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
          </div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2 animate-pulse" />
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-32 animate-pulse" />
        </div>
      </Card>
    );
  }

  return (
    <Card 
      hover={!!onClick} 
      className={`overflow-hidden relative group ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          {/* Icon */}
          <div className={`
            p-3 rounded-xl
            bg-gradient-to-br ${colorClasses[color].bg}
            text-white shadow-lg
            group-hover:scale-110 transition-transform duration-300
          `}>
            {icon}
          </div>
          
          {/* Trend Badge */}
          {trend !== undefined && trend !== null && (
            <div className={`
              flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-semibold
              ${getTrendColor(trend)}
              transition-all duration-300
              group-hover:scale-105
            `}>
              <span className="text-base">{getTrendIcon(trend)}</span>
              <span>{Math.abs(trend)}%</span>
              {trendLabel && <span className="text-xs ml-1">{trendLabel}</span>}
            </div>
          )}
        </div>
        
        {/* Title */}
        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">
          {title}
        </h3>
        
        {/* Value */}
        <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {value}
        </p>
        
        {/* Subtitle */}
        {subtitle && (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {subtitle}
          </p>
        )}
      </div>
      
      {/* Animated Bottom Bar */}
      <div className={`
        absolute bottom-0 left-0 right-0 h-1
        bg-gradient-to-r ${colorClasses[color].bar}
        transform scale-x-0 group-hover:scale-x-100
        transition-transform duration-300 origin-left
      `} />
    </Card>
  );
};