import { useQuery } from '@tanstack/react-query';

import type { Message } from '@darts/shared';

import { api } from '@/lib/api';

export const useMessages = () =>
  useQuery({
    queryKey: ['messages'],
    queryFn: () => api<Message[]>('/messages'),
  });
