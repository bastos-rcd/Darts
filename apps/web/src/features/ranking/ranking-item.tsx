import type { Ranking } from '@darts/shared';

import { cn } from '@/lib/cn';

const PODIUM = [
  'bg-accent-yellow text-brand-dark',
  'bg-brand-pastel text-brand-dark',
  'bg-accent-pink text-brand-dark',
];

interface Props {
  entry: Ranking;
  rank: number;
}

export function RankingItem({ entry, rank }: Props) {
  const { player, score, podium, played } = entry;
  const ratio = played === 0 ? 0 : score / played;
  const stats = [
    { label: 'points', value: score },
    { label: 'podiums', value: podium },
    { label: 'parties', value: played },
  ];

  return (
    <li className="flex flex-col gap-3 rounded-2xl bg-surface p-3">
      <div className="flex items-center gap-3">
        <span
          className={cn(
            'flex size-11 shrink-0 items-center justify-center rounded-xl text-lg font-bold',
            PODIUM[rank - 1] ?? 'bg-surface',
          )}
        >
          {rank}
        </span>
        <span className="min-w-0 flex-1 truncate text-lg font-bold">
          {player.name}
        </span>
        <p className="text-right">
          <span className="block text-2xl font-bold">{ratio.toFixed(2)}</span>
          <span className="block text-xs text-brand-pastel">ratio</span>
        </p>
      </div>

      <dl className="grid grid-cols-3 text-center">
        {stats.map(({ label, value }) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-xs text-brand-pastel">{label}</dt>
            <dd className="font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </li>
  );
}
