import { TriangleAlert, Undo2 } from 'lucide-react';
import { useState, type ComponentProps } from 'react';

import { isValidThrow, type Multiplier, type Throw } from '@darts/game-engine';

import { cn } from '@/lib/cn';

const NUMBERS = [...Array.from({ length: 20 }, (_, i) => i + 1), 25, 0];

function Key({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={cn(
        'flex min-h-11 touch-manipulation items-center justify-center rounded-xl bg-surface text-lg font-bold transition select-none focus-visible:outline-2 focus-visible:outline-brand-purple active:scale-90 disabled:opacity-30',
        className,
      )}
      {...props}
    />
  );
}

interface Props {
  disabled: boolean;
  canUndo: boolean;
  onThrow: (dart: Throw) => void;
  onUndo: () => void;
}

export function DartPad({ disabled, canUndo, onThrow, onUndo }: Props) {
  const [multiplier, setMultiplier] = useState<Multiplier>(1);
  const [penalty, setPenalty] = useState(false);

  const reset = () => {
    setMultiplier(1);
    setPenalty(false);
  };

  const toggle = (value: Multiplier) =>
    setMultiplier((current) => (current === value ? 1 : value));

  return (
    <div className="grid grid-cols-7 gap-1.5">
      {NUMBERS.map((value) => (
        <Key
          key={value}
          disabled={disabled || !isValidThrow(value, multiplier)}
          onClick={() => {
            onThrow({ value, multiplier, penalty });
            reset();
          }}
        >
          {value}
        </Key>
      ))}

      <Key
        aria-pressed={multiplier === 2}
        disabled={disabled}
        onClick={() => toggle(2)}
        className={cn(
          'col-span-2 text-base',
          multiplier === 2 && 'bg-info text-brand-dark',
        )}
      >
        Double
      </Key>
      <Key
        aria-pressed={multiplier === 3}
        disabled={disabled}
        onClick={() => toggle(3)}
        className={cn(
          'col-span-2 text-base',
          multiplier === 3 && 'bg-accent-yellow text-brand-dark',
        )}
      >
        Triple
      </Key>
      <Key
        aria-label="Pénalité"
        aria-pressed={penalty}
        disabled={disabled}
        onClick={() => setPenalty(!penalty)}
        className={cn(penalty && 'bg-accent-pink text-brand-dark')}
      >
        <TriangleAlert aria-hidden className="size-5" />
      </Key>
      <Key
        aria-label="Annuler la dernière fléchette"
        disabled={!canUndo}
        onClick={() => {
          onUndo();
          reset();
        }}
      >
        <Undo2 aria-hidden className="size-5" />
      </Key>
    </div>
  );
}
