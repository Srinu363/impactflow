import React, { useRef } from 'react';

export default function Input({
  label,
  error,
  icon,
  helpText,
  className = '',
  id,
  ...props
}) {
  // stable id generated once per component instance
  const idRef = useRef(id || `input-${Math.random().toString(36).slice(2, 9)}`);
  const inputId = idRef.current;

  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
          {props.required && <span className="text-red-500"> *</span>}
        </label>
      )}

      <div className="relative">
        {icon && (
          // icon visually placed inside the input on the left
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}

        <input
          id={inputId}
          className={`
            w-full px-4 py-2.5 rounded-lg
            bg-white dark:bg-gray-800
            text-gray-900 dark:text-white
            focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
            ${error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}
            ${icon ? 'pl-10' : ''}
          `.replace(/\s+/g, ' ').trim()}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${inputId}-error` : helpText ? `${inputId}-help` : undefined
          }
          {...props}
        />
      </div>

      {error && (
        <p id={`${inputId}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}

      {!error && helpText && (
        <p id={`${inputId}-help`} className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {helpText}
        </p>
      )}
    </div>
  );
}
