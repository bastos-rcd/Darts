import { useQuery } from '@tanstack/react-query';

import type { CurrentSession } from '@/features/session/store';
import { api } from '@/lib/api';

export const useSessions = () =>
  useQuery({
    queryKey: ['sessions'],
    queryFn: () => api<CurrentSession[]>('/sessions'),
  });
