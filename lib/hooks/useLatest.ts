import { useCallback, useRef } from 'react';

// Guards against out-of-order responses. Call the returned function when a
// request starts; it hands back a check that is true only while that request is
// still the most recent one.
const useLatest = () => {
  const latest = useRef(0);

  return useCallback(() => {
    const id = ++latest.current;
    return () => id === latest.current;
  }, []);
};

export default useLatest;
