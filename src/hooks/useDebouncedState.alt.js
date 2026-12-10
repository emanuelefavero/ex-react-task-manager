import { useEffect, useState } from 'react';

/**
 * Manages a state value with a debounce delay. Useful when you want both the immediate state and a debounced version of it.
 */
export const useDebouncedState = (initialState, delay = 300) => {
  const [state, setState] = useState(initialState);
  const [debouncedState, setDebouncedState] = useState(initialState);

  // Update the debounced state after the specified delay whenever the immediate state changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedState(state);
    }, delay);

    // Clear timeout every time state changes to reset the debounce timer
    return () => clearTimeout(timeoutId);
  }, [state, delay]);

  return [state, setState, debouncedState];
};
