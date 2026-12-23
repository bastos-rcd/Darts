import { Check, Play } from 'lucide-react';
import { useState } from 'react';

import { GAME_TYPES } from '@darts/shared';

import { Avatar } from '@/components/avatar';
import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { shuffle } from '@/features/game/shuffle';
import { useGameStore } from '@/features/game/store';
import { usePlayers } from '@/features/players/api';
import { SessionSwitch } from '@/features/session/session-switch';
import { useSessionId } from '@/features/session/store';
import { cn } from '@/lib/cn';

export function SetupPage() {
  const sessionId = useSessionId();
  const players = usePlayers();
  const type = useGameStore((state) => state.type);
  const setType = useGameStore((state) => state.setType);
  const start = useGameStore((state) => state.start);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const selected = selectedIds.flatMap(
    (id) => players.data?.find((player) => player.id === id) ?? [],
  );

  const toggle = (id: string) =>
    setSelectedIds((ids) =>
      ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id],
    );

  const handleStart = () => {
    const order = type === 'killer' ? selected : shuffle(selected);
    start(
      sessionId,
      order.map(({ id, name }) => ({ id, name })),
    );
  };

  const tooMany = type === 'killer' && selected.length > 20;

  return (
    <Page
      title="Jouer"
      action={<SessionSwitch />}
      footer={
        <Button disabled={selected.length < 2 || tooMany} onClick={handleStart}>
          <Play aria-hidden className="size-5" />
          {selected.length < 2
            ? 'Choisissez au moins 2 joueurs'
            : tooMany
              ? '20 joueurs maximum'
              : `Lancer à ${selected.length} joueurs`}
        </Button>
      }
    >
      <div
        role="radiogroup"
        aria-label="Type de partie"
        className="grid shrink-0 grid-cols-4 gap-1 rounded-2xl bg-surface p-1"
      >
        {GAME_TYPES.map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={type === value}
            onClick={() => setType(value)}
            className={cn(
              'min-h-12 rounded-xl font-bold capitalize transition focus-visible:outline-2 focus-visible:outline-brand-purple active:scale-95',
              type === value && 'bg-brand-purple',
            )}
          >
            {value}
          </button>
        ))}
      </div>

      {players.isPending && <p>Chargement...</p>}
      {players.error && <Notice tone="error">{players.error.message}</Notice>}
      {players.data?.length === 0 && (
        <Notice>Ajoutez des joueurs dans l'onglet Joueurs.</Notice>
      )}

      <ul className="grid grid-cols-2 gap-3">
        {players.data?.map((player) => {
          const isSelected = selectedIds.includes(player.id);

          return (
            <li key={player.id}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggle(player.id)}
                className={cn(
                  'flex w-full items-center gap-2 rounded-2xl border-2 p-2 text-left transition focus-visible:outline-2 focus-visible:outline-brand-purple active:scale-95',
                  isSelected
                    ? 'border-brand-purple bg-brand-purple/20'
                    : 'border-transparent bg-surface',
                )}
              >
                <Avatar name={player.name} muted={!isSelected} />
                <span className="min-w-0 flex-1 truncate font-bold">
                  {player.name}
                </span>
                {isSelected && (
                  <Check aria-hidden className="size-5 shrink-0" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </Page>
  );
}
