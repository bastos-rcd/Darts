import { Heart, Skull, Target } from 'lucide-react';

import type { KillerState } from '@darts/game-engine';

import type { GamePlayer } from '@/features/game/store';
import { TurnSlots } from '@/features/game/turn-slots';
import { useScrollToCurrent } from '@/features/game/use-scroll-to-current';
import { cn } from '@/lib/cn';

interface Props {
  players: GamePlayer[];
  state: KillerState;
}

export function KillerScoreboard({ players, state }: Props) {
  const current = useScrollToCurrent(state.currentId);

  return (
    <ol className="flex flex-col gap-2">
      {state.players.map((player, index) => {
        const isCurrent = player.id === state.currentId;
        const isDead = player.lives === 0;

        return (
          <li
            key={player.id}
            ref={isCurrent ? current : undefined}
            aria-current={isCurrent}
            className={cn(
              'flex items-center gap-3 rounded-2xl p-3 transition',
              isCurrent ? 'bg-brand-purple' : 'bg-surface',
              isDead && 'opacity-40',
            )}
          >
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 font-bold">
                <span className="truncate">{players[index]?.name}</span>
                <span className="text-sm font-normal">#{player.number}</span>
                {player.isKiller && (
                  <Skull
                    role="img"
                    aria-label="Killer"
                    className="size-4 shrink-0 text-accent-yellow"
                  />
                )}
              </p>
              {isDead ? (
                <p className="text-sm">Éliminé</p>
              ) : (
                <div className="flex items-center gap-3 text-sm">
                  <span
                    role="img"
                    aria-label={`${player.lives} vies`}
                    className="flex gap-0.5 text-accent-pink"
                  >
                    {[1, 2, 3].map((life) => (
                      <Heart
                        key={life}
                        aria-hidden
                        className={cn(
                          'size-4',
                          life <= player.lives ? 'fill-current' : 'opacity-40',
                        )}
                      />
                    ))}
                  </span>
                  <span className="flex items-center gap-1">
                    <Target aria-label="Touches" className="size-4" />
                    {player.hits}/3
                  </span>
                </div>
              )}
            </div>
            <TurnSlots turn={player.turn} />
          </li>
        );
      })}
    </ol>
  );
}
