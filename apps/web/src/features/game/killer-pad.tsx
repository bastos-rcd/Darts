import { Undo2 } from 'lucide-react';
import { useState } from 'react';

import type { KillerState, Multiplier, Throw } from '@darts/game-engine';

import { PadKey } from '@/features/game/pad-key';
import type { GamePlayer } from '@/features/game/store';
import { cn } from '@/lib/cn';

interface Props {
  players: GamePlayer[];
  state: KillerState;
  disabled: boolean;
  canUndo: boolean;
  onThrow: (dart: Throw) => void;
  onUndo: () => void;
}

export function KillerPad({
  players,
  state,
  disabled,
  canUndo,
  onThrow,
  onUndo,
}: Props) {
  const [multiplier, setMultiplier] = useState<Multiplier>(1);

  const toggle = (value: Multiplier) =>
    setMultiplier((current) => (current === value ? 1 : value));

  const throwAt = (value: number) => {
    onThrow({ value, multiplier });
    setMultiplier(1);
  };

  const targets = state.players
    .map((player, i) => ({ ...player, name: players[i]?.name }))
    .sort((a, b) => a.number - b.number);

  return (
    <div className="grid grid-cols-4 gap-1.5">
      {targets.map((target) => (
        <PadKey
          key={target.id}
          disabled={disabled}
          onClick={() => throwAt(target.number)}
          className={cn(
            'min-h-12 min-w-0 flex-col border-2 border-transparent leading-tight',
            target.id === state.currentId && 'border-accent-yellow',
            target.lives === 0 && 'opacity-40',
          )}
        >
          {target.number}
          <span className="w-full truncate px-1 text-xs font-normal">
            {target.name}
          </span>
        </PadKey>
      ))}

      <PadKey
        className="col-start-1 text-base"
        disabled={disabled}
        onClick={() => throwAt(0)}
      >
        Raté
      </PadKey>
      <PadKey
        aria-pressed={multiplier === 2}
        disabled={disabled}
        onClick={() => toggle(2)}
        className={cn(
          'text-base',
          multiplier === 2 && 'bg-info text-brand-dark',
        )}
      >
        Double
      </PadKey>
      <PadKey
        aria-pressed={multiplier === 3}
        disabled={disabled}
        onClick={() => toggle(3)}
        className={cn(
          'text-base',
          multiplier === 3 && 'bg-accent-yellow text-brand-dark',
        )}
      >
        Triple
      </PadKey>
      <PadKey
        aria-label="Annuler la dernière fléchette"
        disabled={!canUndo}
        onClick={() => {
          onUndo();
          setMultiplier(1);
        }}
      >
        <Undo2 aria-hidden className="size-5" />
      </PadKey>
    </div>
  );
}
