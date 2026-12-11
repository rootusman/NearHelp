import {useMemo, useState} from 'react';
import {Navigation, Route} from './routes';

/** A small back stack. The last route is the one on screen. */
export const useRouteStack = (initial: Route) => {
  const [stack, setStack] = useState<Route[]>([initial]);

  const nav = useMemo<Navigation>(
    () => ({
      push: (stage, params) => setStack(prev => [...prev, {stage, ...params}]),
      replace: (stage, params) =>
        setStack(prev => [...prev.slice(0, -1), {stage, ...params}]),
      reset: routes => setStack(routes),
      goBack: () =>
        setStack(prev => (prev.length > 1 ? prev.slice(0, -1) : prev)),
    }),
    [],
  );

  return {
    nav,
    route: stack[stack.length - 1],
    previous: stack.length > 1 ? stack[stack.length - 2] : undefined,
  };
};
