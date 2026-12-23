import { useEffect, useRef } from 'react';

import { x01Rank, type X01State } from '@darts/game-engine';

import type { GamePlayer } from '@/features/game/store';
import { cn } from '@/lib/cn';

interface Props {
  players: GamePlayer[];
  state: X01State;
}

export function Scoreboard({ players, state }: Props) {
  const current = useRef<HTMLLIElement>(null);
  const points = x01Rank(state);

  useEffect(() => {
    current.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [state.currentId]);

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
            <div className="flex gap-1">
              {[0, 1, 2].map((slot) => {
                const label = player.turn[slot];

                return (
                  <span
                    key={slot}
                    className={cn(
                      'flex h-8 w-10 items-center justify-center rounded-lg bg-black/20 text-sm font-bold',
                      label === 'BUST' &&
                        'bg-accent-orange text-xs text-brand-dark',
                    )}
                  >
                    {label}
                  </span>
                );
              })}
            </div>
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
