import { useEffect, useState } from 'react';

/**
 * Manages a state value that is synchronized with localStorage
 */
export const useStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const storedValue = localStorage.getItem(key);
      return storedValue === null ? initialValue : JSON.parse(storedValue);
    } catch {
      // Catch errors so state can still function even if localStorage fails
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Failed to save ${key} to localStorage`, error);
    }
  }, [key, value]);

  return [value, setValue];
};
