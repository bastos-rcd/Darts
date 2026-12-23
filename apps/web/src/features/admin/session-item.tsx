import { EllipsisVertical, Pencil, Power, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';

import type { Session } from '@darts/shared';

import { Button } from '@/components/button';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { IconButton } from '@/components/icon-button';
import { Modal } from '@/components/modal';
import { Notice } from '@/components/notice';
import { TextField } from '@/components/text-field';
import { useDeleteSession, useUpdateSession } from '@/features/admin/api';
import { cn } from '@/lib/cn';

type View = 'menu' | 'rename' | 'delete' | null;

export function SessionItem({ session }: { session: Session }) {
  const [view, setView] = useState<View>(null);
  const [name, setName] = useState(session.name);
  const update = useUpdateSession();
  const remove = useDeleteSession();
  const error = update.error ?? remove.error;
  const close = () => setView(null);

  const handleRename = (event: FormEvent) => {
    event.preventDefault();
    update.mutate({ id: session.id, name }, { onSuccess: close });
  };

  return (
    <li className="rounded-2xl bg-surface p-3">
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className={cn(
            'flex size-11 shrink-0 items-center justify-center rounded-xl text-lg font-bold uppercase',
            session.active ? 'bg-brand-purple' : 'bg-surface',
          )}
        >
          {session.name[0]}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold">{session.name}</p>
          <p
            className={cn(
              'text-sm',
              session.active ? 'text-success' : 'text-brand-pastel',
            )}
          >
            {session.active ? 'Active' : 'Inactive'}
          </p>
        </div>
        <IconButton
          label={`Actions pour ${session.name}`}
          icon={EllipsisVertical}
          onClick={() => {
            update.reset();
            remove.reset();
            setView('menu');
          }}
        />
      </div>

      {error && view === null && <Notice tone="error">{error.message}</Notice>}

      <Modal open={view === 'menu'} title={session.name} onClose={close}>
        <div className="flex flex-col gap-2">
          <Button
            variant="ghost"
            onClick={() => {
              update.mutate({ id: session.id, active: !session.active });
              close();
            }}
          >
            <Power aria-hidden />
            {session.active ? 'Désactiver' : 'Activer'}
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setName(session.name);
              setView('rename');
            }}
          >
            <Pencil aria-hidden />
            Renommer
          </Button>
          <Button variant="danger" onClick={() => setView('delete')}>
            <Trash2 aria-hidden />
            Supprimer
          </Button>
        </div>
      </Modal>

      <Modal
        open={view === 'rename'}
        title="Renommer la session"
        onClose={close}
      >
        <form onSubmit={handleRename} className="flex flex-col gap-4">
          <TextField
            label="Nom"
            required
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {update.error && <Notice tone="error">{update.error.message}</Notice>}
          <Button type="submit" disabled={update.isPending}>
            Enregistrer
          </Button>
        </form>
      </Modal>

      <ConfirmDialog
        open={view === 'delete'}
        title={`Supprimer ${session.name} ?`}
        confirmLabel="Supprimer"
        onCancel={close}
        onConfirm={() => {
          close();
          remove.mutate(session.id);
        }}
      >
        Ses joueurs et ses parties seront aussi supprimés.
      </ConfirmDialog>
    </li>
  );
}
