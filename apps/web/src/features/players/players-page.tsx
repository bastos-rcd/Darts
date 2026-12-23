import { AddNameForm } from '@/components/add-name-form';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { useCreatePlayer, usePlayers } from '@/features/players/api';
import { PlayerItem } from '@/features/players/player-item';

export function PlayersPage() {
  const players = usePlayers();
  const create = useCreatePlayer();

  return (
    <Page title="Joueurs">
      <AddNameForm
        label="Nouveau joueur"
        submitLabel="Ajouter le joueur"
        onAdd={create.mutateAsync}
      />

      {players.isPending && <p>Chargement...</p>}
      {players.error && <Notice tone="error">{players.error.message}</Notice>}
      {players.data?.length === 0 && <Notice>Aucun joueur.</Notice>}

      <ul className="flex flex-col gap-3">
        {players.data?.map((player) => (
          <PlayerItem key={player.id} player={player} />
        ))}
      </ul>
    </Page>
  );
}
