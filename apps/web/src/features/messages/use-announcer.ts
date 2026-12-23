import type { MessageEvent, MessageType, Player } from '@darts/shared';

import { useMessages } from '@/features/messages/api';
import { speak } from '@/features/messages/speak';

interface GameEvent {
  type: MessageEvent;
  playerId: string;
  score?: number;
}

export function useAnnouncer(
  type: MessageType,
  players: Pick<Player, 'id' | 'name'>[],
) {
  const { data: messages } = useMessages();

  return (event: GameEvent | null) => {
    if (!event) return;

    const candidates = messages?.filter(
      (message) => message.type === type && message.event === event.type,
    );
    const message = candidates?.[Math.floor(Math.random() * candidates.length)];
    const player = players.find(({ id }) => id === event.playerId);
    if (!message || !player) return;

    speak(
      message.text
        .replaceAll('{player}', () => player.name)
        .replaceAll('{score}', () => `${event.score ?? ''}`),
    );
  };
}
