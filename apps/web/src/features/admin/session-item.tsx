import { Power } from 'lucide-react';

import type { Session } from '@darts/shared';

import { NamedItem } from '@/components/named-item';
import { useDeleteSession, useUpdateSession } from '@/features/admin/api';
import { cn } from '@/lib/cn';

export function SessionItem({ session }: { session: Session }) {
  const { id, name, active } = session;
  const update = useUpdateSession();
  const remove = useDeleteSession();

  return (
    <NamedItem
      name={name}
      muted={!active}
      subtitle={
        <p
          className={cn(
            'text-sm',
            active ? 'text-success' : 'text-brand-pastel',
          )}
        >
          {active ? 'Active' : 'Inactive'}
        </p>
      }
      extraAction={{
        label: active ? 'Désactiver' : 'Activer',
        icon: Power,
        run: () => update.mutateAsync({ id, active: !active }),
      }}
      renameTitle="Renommer la session"
      deleteWarning="Ses joueurs et ses parties seront aussi supprimés."
      onRename={(newName) => update.mutateAsync({ id, name: newName })}
      onDelete={() => remove.mutateAsync(id)}
    />
  );
}
