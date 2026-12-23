import {
  EllipsisVertical,
  Pencil,
  Trash2,
  type LucideIcon,
} from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { Button } from '@/components/button';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { IconButton } from '@/components/icon-button';
import { Modal } from '@/components/modal';
import { Notice } from '@/components/notice';
import { TextField } from '@/components/text-field';
import { useAction } from '@/lib/use-action';

interface Props {
  name: string;
  subtitle?: ReactNode;
  muted?: boolean;
  extraAction?: {
    label: string;
    icon: LucideIcon;
    run: () => Promise<unknown>;
  };
  renameTitle: string;
  deleteWarning: string;
  onRename: (name: string) => Promise<unknown>;
  onDelete: () => Promise<unknown>;
}

type View = 'menu' | 'rename' | 'delete' | null;

export function NamedItem({
  name,
  subtitle,
  muted,
  extraAction,
  renameTitle,
  deleteWarning,
  onRename,
  onDelete,
}: Props) {
  const [view, setView] = useState<View>(null);
  const [draft, setDraft] = useState(name);
  const { run, error, pending, reset } = useAction();
  const close = () => setView(null);

  const handleRename = async (event: FormEvent) => {
    event.preventDefault();
    if (await run(() => onRename(draft))) close();
  };

  return (
    <li className="rounded-2xl bg-surface p-3">
      <div className="flex items-center gap-3">
        <Avatar name={name} muted={muted} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold">{name}</p>
          {subtitle}
        </div>
        <IconButton
          label={`Actions pour ${name}`}
          icon={EllipsisVertical}
          onClick={() => {
            reset();
            setView('menu');
          }}
        />
      </div>

      {error && view === null && <Notice tone="error">{error}</Notice>}

      <Modal open={view === 'menu'} title={name} onClose={close}>
        <div className="flex flex-col gap-2">
          {extraAction && (
            <Button
              variant="ghost"
              onClick={() => {
                close();
                run(extraAction.run);
              }}
            >
              <extraAction.icon aria-hidden />
              {extraAction.label}
            </Button>
          )}
          <Button
            variant="ghost"
            onClick={() => {
              setDraft(name);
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

      <Modal open={view === 'rename'} title={renameTitle} onClose={close}>
        <form onSubmit={handleRename} className="flex flex-col gap-4">
          <TextField
            label="Nom"
            required
            minLength={2}
            maxLength={100}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          {error && <Notice tone="error">{error}</Notice>}
          <Button type="submit" disabled={pending}>
            Enregistrer
          </Button>
        </form>
      </Modal>

      <ConfirmDialog
        open={view === 'delete'}
        title={`Supprimer ${name} ?`}
        confirmLabel="Supprimer"
        onCancel={close}
        onConfirm={() => {
          close();
          run(onDelete);
        }}
      >
        {deleteWarning}
      </ConfirmDialog>
    </li>
  );
}
