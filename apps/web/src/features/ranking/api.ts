import type { Ranking } from '@darts/shared';
import { useQuery } from '@tanstack/react-query';

import { useSessionId } from '@/features/session/store';
import { api } from '@/lib/api';

export function useRanking() {
  const sessionId = useSessionId();

  return useQuery({
    queryKey: ['sessions', sessionId, 'ranking'],
    queryFn: () => api<Ranking[]>(`/sessions/${sessionId}/ranking`),
  });
}
