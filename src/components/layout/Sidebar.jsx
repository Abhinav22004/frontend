import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../contexts/AppContext';

export const Sidebar = ({ isOpen, onToggle, onNavigate }) => {
  const { role } = useApp();
  const [activeItem, setActiveItem] = useState('Dashboard');
  const [hoveredItem, setHoveredItem] = useState(null);
  const sidebarRef = useRef(null);

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/dashboard', adminOnly: false },
    { icon: '📈', label: 'Analytics', path: '/analytics', adminOnly: false },
    { icon: '🥧', label: 'Reports', path: '/reports', adminOnly: false },
    { icon: '💰', label: 'Transactions', path: '/transactions', adminOnly: false },
    { icon: '📅', label: 'Budget', path: '/budget', adminOnly: true },
    { icon: '🎯', label: 'Insights', path: '/insights', adminOnly: false },
    { icon: '📄', label: 'Documents', path: '/documents', adminOnly: true },
    { icon: '⚙️', label: 'Settings', path: '/settings', adminOnly: true },
    { icon: '❓', label: 'Help', path: '/help', adminOnly: false }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    !item.adminOnly || role === 'admin'
  );

  const handleNavigation = (item) => {
    setActiveItem(item.label);
    if (onNavigate) {
      onNavigate(item.path);
    }
    // Close sidebar on mobile after navigation
    if (window.innerWidth < 1024) {
      onToggle();
    }
  };

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target) && isOpen && window.innerWidth < 1024) {
        onToggle();
      }
    };
    
    const handleEscKey = (event) => {
      if (event.key === 'Escape' && isOpen && window.innerWidth < 1024) {
        onToggle();
      }
    };
    
    if (isOpen && window.innerWidth < 1024) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscKey);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscKey);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onToggle]);

  return (
    <>
      {/* Mobile overlay */}
      <div 
        className={`
          fixed inset-0 bg-black/50 backdrop-blur-sm z-40
          transition-all duration-300
          lg:hidden
          ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}
        `}
        onClick={onToggle}
      />

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`
          fixed left-0 top-0 bottom-0 z-50
          w-64 bg-white dark:bg-gray-900
          border-r border-gray-200 dark:border-gray-800
          flex flex-col
          shadow-xl
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <div className="overflow-hidden transition-all duration-300">
              <h1 className={`text-lg font-bold text-gray-900 dark:text-white whitespace-nowrap ${!isOpen && 'hidden'}`}>
                FinanceDash
              </h1>
              <p className={`text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap ${!isOpen && 'hidden'}`}>
                Smart Money Management
              </p>
            </div>
          </div>
        </div>

        {/* User Info Section */}
        <div className={`p-4 border-b border-gray-200 dark:border-gray-800 ${!isOpen && 'hidden'}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
              {role === 'admin' ? 'A' : 'V'}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {role === 'admin' ? 'Admin User' : 'Guest User'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                {role} mode
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {filteredMenuItems.map((item, index) => {
            const isActive = activeItem === item.label;
            const isHovered = hoveredItem === index;
            
            return (
              <button
                key={index}
                onClick={() => handleNavigation(item)}
                onMouseEnter={() => setHoveredItem(index)}
                onMouseLeave={() => setHoveredItem(null)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl
                  transition-all duration-200 group relative
                  ${isActive 
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md shadow-blue-500/20' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }
                  ${isHovered && !isActive && isOpen ? 'translate-x-1' : ''}
                `}
              >
                <span className="text-xl">{item.icon}</span>
                <span className={`text-sm font-medium whitespace-nowrap transition-all duration-300 ${!isOpen && 'hidden'}`}>
                  {item.label}
                </span>
                
                {/* Tooltip for collapsed sidebar */}
                {!isOpen && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none z-50">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer Section */}
        <div className={`p-4 border-t border-gray-200 dark:border-gray-800 ${!isOpen && 'hidden'}`}>
          <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
            <p>Version 1.0.0</p>
            <p className="mt-1">© 2024 FinanceDash</p>
          </div>
        </div>

        {/* Desktop Toggle Button */}
        <button
          onClick={onToggle}
          className="
            absolute -right-3 top-20 
            p-1.5 bg-white dark:bg-gray-800 
            border border-gray-200 dark:border-gray-700 
            rounded-full shadow-md hover:shadow-lg 
            transition-all duration-200 
            hidden lg:flex items-center justify-center
            hover:scale-110
          "
          aria-label="Toggle sidebar"
        >
          {isOpen ? (
            <svg className="w-4 h-4 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          ) : (
            <svg className="w-4 h-4 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          )}
        </button>
      </aside>
    </>
  );
};