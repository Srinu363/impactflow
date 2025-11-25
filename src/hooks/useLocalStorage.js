import { useState, useCallback, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  // read from localStorage (SSR-safe)
  const readValue = () => {
    try {
      if (typeof window === 'undefined') return initialValue;
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (err) {
      console.warn('useLocalStorage: read error', err);
      return initialValue;
    }
  };

  const [storedValue, setStoredValue] = useState(readValue);

  // keep localStorage in sync when key or storedValue changes
  useEffect(() => {
    try {
      if (typeof window === 'undefined') return;
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (err) {
      console.warn('useLocalStorage: write error', err);
    }
  }, [key, storedValue]);

  // update value (supports functional updater)
  const setValue = useCallback(
    (value) => {
      setStoredValue((prev) => {
        const valueToStore = typeof value === 'function' ? value(prev) : value;
        try {
          if (typeof window !== 'undefined') {
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
          }
        } catch (err) {
          console.warn('useLocalStorage: set error', err);
        }
        return valueToStore;
      });
    },
    [key]
  );

  // respond to storage events (multi-tab sync)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleStorage = (e) => {
      if (e.key !== key) return;
      try {
        setStoredValue(e.newValue ? JSON.parse(e.newValue) : null);
      } catch {
        setStoredValue(null);
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key]);

  return [storedValue, setValue];
}
