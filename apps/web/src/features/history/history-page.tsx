import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { useGames } from '@/features/history/api';
import { HistoryItem } from '@/features/history/history-item';
import { usePlayers } from '@/features/players/api';

export function HistoryPage() {
  const games = useGames();
  const players = usePlayers();
  const error = games.error ?? players.error;

  return (
    <Page title="Historique">
      {(games.isPending || players.isPending) && <p>Chargement...</p>}
      {error && <Notice tone="error">{error.message}</Notice>}
      {games.data?.length === 0 && (
        <Notice>Aucune partie enregistrée pour le moment.</Notice>
      )}

      {players.data && (
        <ul className="flex flex-col gap-3">
          {games.data?.map((game) => (
            <HistoryItem key={game.id} game={game} players={players.data} />
          ))}
        </ul>
      )}
    </Page>
  );
}
