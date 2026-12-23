import { useState } from 'react';

import { playX01 } from '@darts/game-engine';

import { Button } from '@/components/button';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { useGameStore, type CurrentGame } from '@/features/game/store';

export function GamePage({ game }: { game: CurrentGame }) {
  const end = useGameStore((state) => state.end);
  const [confirming, setConfirming] = useState(false);
  const { players } = playX01(
    Number(game.type),
    game.players.map((player) => player.id),
    game.throws,
  );

  return (
    <Page
      title={`Partie en ${game.type}`}
      footer={
        <Button variant="ghost" onClick={() => setConfirming(true)}>
          Abandonner la partie
        </Button>
      }
    >
      <Notice>La saisie des fléchettes arrive à la prochaine étape.</Notice>

      <ol className="flex flex-col gap-2">
        {players.map((player, index) => (
          <li
            key={player.id}
            className="flex items-center gap-3 rounded-2xl bg-surface p-4"
          >
            <span className="text-brand-pastel">{index + 1}</span>
            <span className="min-w-0 flex-1 truncate font-bold">
              {game.players[index]?.name}
            </span>
            <span className="text-2xl font-bold">{player.remaining}</span>
          </li>
        ))}
      </ol>

      <ConfirmDialog
        open={confirming}
        title="Abandonner la partie ?"
        confirmLabel="Abandonner"
        onCancel={() => setConfirming(false)}
        onConfirm={end}
      >
        Elle ne sera pas enregistrée.
      </ConfirmDialog>
    </Page>
  );
}
