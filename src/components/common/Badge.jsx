import React from 'react';
 export default function Badge({ children, variant = 'primary', className = '' }) {
  const variants = {
    primary: 'bg-primary text-white',
    secondary: 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white',
    success: 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200',
    error: 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200',
    warning: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200'
  };
  return (
    <span>
      {children}
    </span>
  );
 }