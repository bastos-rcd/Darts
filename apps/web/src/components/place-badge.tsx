import { cn } from '@/lib/cn';

const PODIUM = [
  'bg-accent-yellow text-brand-dark',
  'bg-brand-pastel text-brand-dark',
  'bg-accent-pink text-brand-dark',
];

interface Props {
  place: number;
  small?: boolean;
}

export function PlaceBadge({ place, small }: Props) {
  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center font-bold',
        small ? 'size-7 rounded-lg text-sm' : 'size-11 rounded-xl text-lg',
        PODIUM[place - 1] ?? 'bg-surface',
      )}
    >
      {place}
    </span>
  );
}
