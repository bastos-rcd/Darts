import {
  Check,
  Pencil,
  ToggleLeft,
  ToggleRight,
  Trash2,
  X,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';

import type { Session } from '@darts/shared';

import { ConfirmDialog } from '@/components/confirm-dialog';
import { IconButton } from '@/components/icon-button';
import { Notice } from '@/components/notice';
import { useDeleteSession, useUpdateSession } from '@/features/admin/api';
import { cn } from '@/lib/cn';

export function SessionItem({ session }: { session: Session }) {
  const [draft, setDraft] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const update = useUpdateSession();
  const remove = useDeleteSession();
  const error = update.error ?? remove.error;

  const handleRename = (event: FormEvent) => {
    event.preventDefault();
    update.mutate(
      { id: session.id, name: draft ?? '' },
      { onSuccess: () => setDraft(null) },
    );
  };

  return (
    <li className="border border-brand-pastel/30">
      {draft === null ? (
        <div className="flex items-center gap-1 pl-3">
          <span
            className={cn(
              'min-w-0 flex-1 truncate font-bold',
              !session.active && 'line-through opacity-50',
            )}
          >
            {session.name}
          </span>
          <IconButton
            label={session.active ? 'Désactiver' : 'Activer'}
            icon={session.active ? ToggleRight : ToggleLeft}
            className={session.active ? 'text-success' : 'text-brand-pastel'}
            disabled={update.isPending}
            onClick={() =>
              update.mutate({ id: session.id, active: !session.active })
            }
          />
          <IconButton
            label="Renommer"
            icon={Pencil}
            onClick={() => setDraft(session.name)}
          />
          <IconButton
            label="Supprimer"
            icon={Trash2}
            className="text-error"
            onClick={() => setConfirming(true)}
          />
        </div>
      ) : (
        <form onSubmit={handleRename} className="flex items-center gap-1">
          <input
            aria-label="Nom de la session"
            autoFocus
            required
            minLength={2}
            maxLength={100}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="min-h-12 min-w-0 flex-1 bg-transparent px-3 outline-none"
          />
          <IconButton
            type="submit"
            label="Valider"
            icon={Check}
            className="text-success"
          />
          <IconButton label="Annuler" icon={X} onClick={() => setDraft(null)} />
        </form>
      )}

      {error && <Notice tone="error">{error.message}</Notice>}

      <ConfirmDialog
        open={confirming}
        title={`Supprimer ${session.name} ?`}
        confirmLabel="Supprimer"
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false);
          remove.mutate(session.id);
        }}
      >
        Ses joueurs et ses parties seront aussi supprimés.
      </ConfirmDialog>
    </li>
  );
}
