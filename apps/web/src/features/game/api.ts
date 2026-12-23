import { useMutation, useQueryClient } from '@tanstack/react-query';

import { playX01, x01Rank } from '@darts/game-engine';

import type { CurrentGame } from '@/features/game/store';
import { api } from '@/lib/api';

export function useSaveGame() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: ({ id, sessionId, type, players, throws }: CurrentGame) => {
      const state = playX01(
        Number(type),
        players.map((player) => player.id),
        throws,
      );

      return api(`/sessions/${sessionId}/games`, {
        method: 'POST',
        body: { id, type, rank: x01Rank(state) },
      });
    },
    onSuccess: (_data, { sessionId }) =>
      client.invalidateQueries({ queryKey: ['sessions', sessionId] }),
  });
}
