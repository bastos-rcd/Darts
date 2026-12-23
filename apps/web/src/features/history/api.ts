import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { GameType, Rank } from '@darts/shared';

import { useSessionId } from '@/features/session/store';
import { api } from '@/lib/api';

export interface SavedGame {
  id: string;
  type: GameType;
  date: string;
  rank: Rank;
}

export function useGames() {
  const sessionId = useSessionId();

  return useQuery({
    queryKey: ['sessions', sessionId, 'games'],
    queryFn: () => api<SavedGame[]>(`/sessions/${sessionId}/games`),
  });
}

export function useDeleteGame() {
  const sessionId = useSessionId();
  const client = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      api(`/sessions/${sessionId}/games/${id}`, { method: 'DELETE' }),
    onSuccess: () =>
      client.invalidateQueries({ queryKey: ['sessions', sessionId] }),
  });
}
