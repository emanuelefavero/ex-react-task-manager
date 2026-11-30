import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Manages a state value with a debounce delay (the setter is debounced)
 */
export const useDebouncedState = (initialState, delay = 300) => {
  const [state, setState] = useState(initialState);
  const timeoutRef = useRef(null);

  const debouncedSetState = useCallback(
    nextState => {
      // Ensures any scheduled state update is cancelled before a new one
      clearTimeout(timeoutRef.current);

      timeoutRef.current = setTimeout(() => {
        setState(nextState);
      }, delay);
    },
    [delay],
  );

  // Cleanup timeout on component unmount to prevent memory leaks
  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return [state, debouncedSetState];
};
