import { useCallback, useState } from 'react';
import useLatest from './useLatest';

const useLoading = <T extends (...args: any[]) => Promise<any>>(action: T) => {
  const [loading, setLoading] = useState(false); // loading state - returned by function

  const begin = useLatest();

  // Memoised so callers can list it as an effect dependency without looping.
  const doAction = useCallback(
    (...args: Parameters<T>) => {
      const isLatest = begin();
      setLoading(true);
      // An overtaken call must not hide the spinner of the one that replaced it.
      return action(...args).finally(() => {
        if (isLatest()) setLoading(false);
      });
    },
    [action, begin]
  );

  return [doAction, loading] as const;
};

export default useLoading;
