import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Manages a state value with a debounce delay
 */
export const useDebouncedState = (initialValue, delay = 300) => {
  const [value, setValue] = useState(initialValue);
  const timeoutRef = useRef(null);

  const updateValue = useCallback(
    nextValue => {
      // Ensure any previous timeout is cancelled before setting a new one
      clearTimeout(timeoutRef.current);

      timeoutRef.current = setTimeout(() => {
        setValue(nextValue);
      }, delay);
    },
    [delay],
  );

  // Cleanup timeout on component unmount to prevent memory leaks
  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return [value, updateValue];
};
