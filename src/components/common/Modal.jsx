import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    // lock background scrolling
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  return (
    // backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
      aria-modal="true"
      role="dialog"
      aria-labelledby="modal-title"
      onClick={onClose} // clicking backdrop closes
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* modal panel */}
      <div
        className={`relative z-10 w-full ${sizes[size] || sizes.md} mx-auto`}
        onClick={(e) => e.stopPropagation()} // prevent backdrop close when clicking inside
      >
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl overflow-hidden">
          {/* header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
            <h2 id="modal-title" className="text-lg font-medium text-gray-900 dark:text-gray-100">
              {title}
            </h2>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* body */}
          <div className="p-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
