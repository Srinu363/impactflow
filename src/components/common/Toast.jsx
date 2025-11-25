import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export default function Toast({
  message,
  type = 'info',
  duration = 3000,
  onClose = () => {},
  className = '',
}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose?.();
    }, duration);

    return () => {
      clearTimeout(timer);
    };
  }, [duration, onClose]);

  const icons = {
    success: <CheckCircle className="w-5 h-5" />,
    error: <AlertCircle className="w-5 h-5" />,
    warning: <AlertTriangle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
  };

  const colors = {
    success:
      'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200 border border-green-200 dark:border-green-800',
    error:
      'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800',
    warning:
      'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 border border-yellow-200 dark:border-yellow-800',
    info:
      'bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-800',
  };

  const colorClass = colors[type] || colors.info;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`max-w-md w-full ${colorClass} rounded-lg shadow-sm p-3 flex items-start gap-3 ${className}`}
    >
      <div className="mt-0.5">{icons[type]}</div>

      <div className="flex-1 text-sm leading-tight">{message}</div>

      <button
        type="button"
        aria-label="Dismiss toast"
        onClick={onClose}
        className="ml-2 p-1 rounded hover:bg-black/5 dark:hover:bg-white/5 focus:outline-none"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
