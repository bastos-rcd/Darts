import { x01Rank, type X01State } from '@darts/game-engine';

import type { GamePlayer } from '@/features/game/store';
import { TurnSlots } from '@/features/game/turn-slots';
import { useScrollToCurrent } from '@/features/game/use-scroll-to-current';
import { cn } from '@/lib/cn';

interface Props {
  players: GamePlayer[];
  state: X01State;
}

export function Scoreboard({ players, state }: Props) {
  const current = useScrollToCurrent(state.currentId);
  const points = x01Rank(state);

  return (
    <ol className="flex flex-col gap-2">
      {state.players.map((player, index) => {
        const isCurrent = player.id === state.currentId;
        const place = state.finishOrder.indexOf(player.id) + 1;

        return (
          <li
            key={player.id}
            ref={isCurrent ? current : undefined}
            aria-current={isCurrent}
            className={cn(
              'flex items-center gap-3 rounded-2xl p-3 transition-colors',
              isCurrent ? 'bg-brand-purple' : 'bg-surface',
            )}
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">{players[index]?.name}</p>
              {player.finished && (
                <p className="text-sm text-success">
                  {place === 1 ? '1er' : `${place}e`} · {points[index]?.score}{' '}
                  pts
                </p>
              )}
            </div>
            <TurnSlots turn={player.turn} />
            <span
              key={player.remaining}
              className="w-14 animate-fade-up text-right text-2xl font-bold"
            >
              {player.remaining}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
