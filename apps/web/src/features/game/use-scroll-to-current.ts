import { useEffect, useRef } from 'react';

export function useScrollToCurrent(currentId: string | null) {
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [currentId]);

  return ref;
}
