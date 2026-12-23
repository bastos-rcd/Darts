import { Trash2 } from 'lucide-react';
import { useState } from 'react';

import type { Player } from '@darts/shared';

import { ConfirmDialog } from '@/components/confirm-dialog';
import { IconButton } from '@/components/icon-button';
import { Notice } from '@/components/notice';
import { PlaceBadge } from '@/components/place-badge';
import { useDeleteGame, type SavedGame } from '@/features/history/api';

const dateFormat = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'short',
  timeStyle: 'short',
});

interface Props {
  game: SavedGame;
  players: Player[];
}

export function HistoryItem({ game, players }: Props) {
  const [confirming, setConfirming] = useState(false);
  const remove = useDeleteGame();
  const title = game.type === 'killer' ? 'Killer' : game.type;
  const date = dateFormat.format(new Date(game.date));

  const podium = game.rank
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return (
    <li className="flex flex-col gap-2 rounded-2xl bg-surface p-3">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-lg font-bold">{title}</p>
          <p className="text-sm text-brand-pastel">{date}</p>
        </div>
        <IconButton
          label={`Supprimer la partie ${title} du ${date}`}
          icon={Trash2}
          disabled={remove.isPending}
          onClick={() => setConfirming(true)}
        />
      </div>

      {podium.length === 0 ? (
        <p className="text-sm text-brand-pastel">Aucun gagnant</p>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {podium.map(({ player, score }) => (
            <li key={player} className="flex items-center gap-2">
              <PlaceBadge
                place={podium.findIndex((other) => other.score === score) + 1}
                small
              />
              <span className="min-w-0 flex-1 truncate">
                {players.find(({ id }) => id === player)?.name ??
                  'Joueur supprimé'}
              </span>
              <span className="text-sm text-brand-pastel">{score} pts</span>
            </li>
          ))}
        </ul>
      )}

      {remove.error && <Notice tone="error">{remove.error.message}</Notice>}

      <ConfirmDialog
        open={confirming}
        title="Supprimer cette partie ?"
        confirmLabel="Supprimer"
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false);
          remove.mutate(game.id);
        }}
      >
        Ses points seront retirés du classement.
      </ConfirmDialog>
    </li>
  );
}
