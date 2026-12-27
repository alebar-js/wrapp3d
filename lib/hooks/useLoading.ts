import { useCallback, useState } from 'react';

const useLoading = <T extends (...args: any[]) => Promise<any>>(action: T) => {
  const [loading, setLoading] = useState(false); // loading state - returned by function

  // Memoised so callers can list it as an effect dependency without looping.
  const doAction = useCallback(
    (...args: Parameters<T>) => {
      setLoading(true);
      return action(...args).finally(() => setLoading(false));
    },
    [action]
  );

  return [doAction, loading] as const;
};

export default useLoading;
