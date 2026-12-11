import {useCallback, useEffect, useRef} from 'react';

/** setTimeout that is cancelled when the component goes away (or on clear). */
export const useTimers = () => {
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());

  const clear = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current.clear();
  }, []);

  const later = useCallback((action: () => void, delay: number) => {
    const id = setTimeout(() => {
      timers.current.delete(id);
      action();
    }, delay);
    timers.current.add(id);
  }, []);

  useEffect(() => clear, [clear]);

  return {later, clear};
};
