import {createContext, useCallback, useContext, useRef, useState} from 'react';

/**
 * Keeps what the person typed in memory, so it is still there when they leave
 * a screen and come back. Nothing is written to the phone's storage.
 */
export type DraftStore = {
  has: (key: string) => boolean;
  get: (key: string) => unknown;
  set: (key: string, value: unknown) => void;
  /** Forgets every draft whose key starts with one of the prefixes. */
  clear: (...prefixes: string[]) => void;
};

export const createDraftStore = (): DraftStore => {
  const values = new Map<string, unknown>();
  return {
    has: key => values.has(key),
    get: key => values.get(key),
    set: (key, value) => {
      values.set(key, value);
    },
    clear: (...prefixes) => {
      Array.from(values.keys()).forEach(key => {
        if (prefixes.some(prefix => key.startsWith(prefix))) {
          values.delete(key);
        }
      });
    },
  };
};

export const DraftContext = createContext<DraftStore>(createDraftStore());

/** Like useState, but the value is remembered under `key`. */
export const useDraftState = <T>(
  key: string,
  initial: T,
): [T, (next: T | ((prev: T) => T)) => void] => {
  const store = useContext(DraftContext);
  const [value, setValue] = useState<T>(() =>
    store.has(key) ? (store.get(key) as T) : initial,
  );
  const latest = useRef(value);

  // Saved right away (not in an effect), so it is kept even when the same tap
  // also leaves the screen.
  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      const result =
        typeof next === 'function'
          ? (next as (prev: T) => T)(latest.current)
          : next;
      latest.current = result;
      store.set(key, result);
      setValue(result);
    },
    [key, store],
  );

  return [value, update];
};
