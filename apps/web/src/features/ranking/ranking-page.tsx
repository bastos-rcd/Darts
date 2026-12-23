import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { useRanking } from '@/features/ranking/api';
import { RankingItem } from '@/features/ranking/ranking-item';

export function RankingPage() {
  const ranking = useRanking();

  return (
    <Page title="Classement">
      {ranking.isPending && <p>Chargement...</p>}
      {ranking.error && <Notice tone="error">{ranking.error.message}</Notice>}
      {ranking.data?.length === 0 && (
        <Notice>
          Aucune partie enregistrée. Lancez une partie pour ouvrir le
          classement.
        </Notice>
      )}

      <ol className="flex flex-col gap-3">
        {ranking.data?.map((entry, index) => (
          <RankingItem key={entry.player.id} entry={entry} rank={index + 1} />
        ))}
      </ol>
    </Page>
  );
}
