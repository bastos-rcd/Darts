import type { Player } from '@darts/shared';

import { NamedItem } from '@/components/named-item';
import { useDeletePlayer, useRenamePlayer } from '@/features/players/api';

export function PlayerItem({ player }: { player: Player }) {
  const rename = useRenamePlayer();
  const remove = useDeletePlayer();

  return (
    <NamedItem
      name={player.name}
      renameTitle="Renommer le joueur"
      deleteWarning="Il n'apparaîtra plus au classement."
      onRename={(name) => rename.mutateAsync({ id: player.id, name })}
      onDelete={() => remove.mutateAsync(player.id)}
    />
  );
}
