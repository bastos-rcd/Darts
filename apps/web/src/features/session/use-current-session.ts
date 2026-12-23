import { useEffect } from 'react';

import { useSessions } from '@/features/session/api';
import { useSessionStore } from '@/features/session/store';

export function useCurrentSession() {
  const session = useSessionStore((state) => state.session);
  const select = useSessionStore((state) => state.select);
  const { data } = useSessions();

  useEffect(() => {
    if (!session || !data) return;

    const found = data.find(({ id }) => id === session.id);
    if (!found) select(null);
    else if (found.name !== session.name) select(found);
  }, [data, session, select]);

  return session;
}
