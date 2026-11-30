import { useCallback, useEffect, useRef, useState } from 'react';

export const useDebouncedState = (initialValue, delay = 300) => {
  const [value, setValue] = useState(initialValue);
  const timeoutRef = useRef(null);

  // Debounced handler using a timeout to delay updating the state (memoized)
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
