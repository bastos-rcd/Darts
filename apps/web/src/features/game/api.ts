import { useMutation, useQueryClient } from '@tanstack/react-query';

import { gameRank } from '@/features/game/rules';
import type { CurrentGame } from '@/features/game/store';
import { api } from '@/lib/api';

export function useSaveGame() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: (game: CurrentGame) =>
      api(`/sessions/${game.sessionId}/games`, {
        method: 'POST',
        body: { id: game.id, type: game.type, rank: gameRank(game) },
      }),
    onSuccess: (_data, { sessionId }) =>
      client.invalidateQueries({ queryKey: ['sessions', sessionId] }),
  });
}
