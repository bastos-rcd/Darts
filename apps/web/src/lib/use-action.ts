import { useState } from 'react';

export function useAction() {
  const [error, setError] = useState<string>();
  const [pending, setPending] = useState(false);

  const run = async (action: () => Promise<unknown>) => {
    setError(undefined);
    setPending(true);
    try {
      await action();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Une erreur est survenue');
      return false;
    } finally {
      setPending(false);
    }
  };

  return { run, error, pending, reset: () => setError(undefined) };
}
