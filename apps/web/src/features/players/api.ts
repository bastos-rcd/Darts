import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { Player } from '@darts/shared';

import { useSessionId } from '@/features/session/store';
import { api } from '@/lib/api';

export function usePlayers() {
  const sessionId = useSessionId();

  return useQuery({
    queryKey: ['sessions', sessionId, 'players'],
    queryFn: () => api<Player[]>(`/sessions/${sessionId}/players`),
  });
}

function usePlayerMutation<T>(
  mutationFn: (basePath: string, input: T) => Promise<unknown>,
) {
  const sessionId = useSessionId();
  const client = useQueryClient();

  return useMutation({
    mutationFn: (input: T) =>
      mutationFn(`/sessions/${sessionId}/players`, input),
    onSuccess: () =>
      client.invalidateQueries({ queryKey: ['sessions', sessionId] }),
  });
}

export const useCreatePlayer = () =>
  usePlayerMutation((path, name: string) =>
    api(path, { method: 'POST', body: { name } }),
  );

export const useRenamePlayer = () =>
  usePlayerMutation((path, { id, name }: Pick<Player, 'id' | 'name'>) =>
    api(`${path}/${id}`, { method: 'PATCH', body: { name } }),
  );

export const useDeletePlayer = () =>
  usePlayerMutation((path, id: string) =>
    api(`${path}/${id}`, { method: 'DELETE' }),
  );
