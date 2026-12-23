import { cn } from '@/lib/cn';

export function TurnSlots({ turn }: { turn: string[] }) {
  return (
    <div className="flex gap-1">
      {[0, 1, 2].map((slot) => (
        <span
          key={slot}
          className={cn(
            'flex h-8 w-10 items-center justify-center rounded-lg bg-black/20 text-sm font-bold',
            turn[slot] === 'BUST' && 'bg-accent-orange text-xs text-brand-dark',
          )}
        >
          {turn[slot]}
        </span>
      ))}
    </div>
  );
}
