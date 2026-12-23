import { cn } from '@/lib/cn';

export function Avatar({ name, muted }: { name: string; muted?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex size-11 shrink-0 items-center justify-center rounded-xl text-lg font-bold uppercase',
        muted ? 'bg-surface' : 'bg-brand-purple',
      )}
    >
      {name[0]}
    </span>
  );
}
