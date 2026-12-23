import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';

import type { Message } from '@darts/shared';

import { Button } from '@/components/button';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { IconButton } from '@/components/icon-button';
import { Modal } from '@/components/modal';
import { Notice } from '@/components/notice';
import { MessageForm } from '@/features/admin/message-form';
import {
  useDeleteMessage,
  useUpdateMessage,
} from '@/features/admin/messages-api';
import { EVENT_LABELS, TYPE_LABELS } from '@/features/messages/labels';
import { useAction } from '@/lib/use-action';

type View = 'menu' | 'edit' | 'delete' | null;

export function MessageItem({ message }: { message: Message }) {
  const { id, type, event, text } = message;
  const [view, setView] = useState<View>(null);
  const update = useUpdateMessage(id);
  const remove = useDeleteMessage();
  const { run, error } = useAction();
  const close = () => setView(null);

  return (
    <li className="rounded-2xl bg-surface p-3">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="wrap-break-word">{text}</p>
          <p className="text-sm text-brand-pastel">
            {TYPE_LABELS[type]} · {EVENT_LABELS[event]}
          </p>
        </div>
        <IconButton
          label={`Actions pour le message « ${text} »`}
          icon={EllipsisVertical}
          onClick={() => setView('menu')}
        />
      </div>

      {error && <Notice tone="error">{error}</Notice>}

      <Modal open={view === 'menu'} title="Message" onClose={close}>
        <div className="flex flex-col gap-2">
          <Button variant="ghost" onClick={() => setView('edit')}>
            <Pencil aria-hidden />
            Modifier
          </Button>
          <Button variant="danger" onClick={() => setView('delete')}>
            <Trash2 aria-hidden />
            Supprimer
          </Button>
        </div>
      </Modal>

      <Modal open={view === 'edit'} title="Modifier le message" onClose={close}>
        <MessageForm
          initial={{ type, event, text }}
          onSubmit={update.mutateAsync}
          onDone={close}
        />
      </Modal>

      <ConfirmDialog
        open={view === 'delete'}
        title="Supprimer ce message ?"
        confirmLabel="Supprimer"
        onCancel={close}
        onConfirm={() => {
          close();
          run(() => remove.mutateAsync(id));
        }}
      >
        {text}
      </ConfirmDialog>
    </li>
  );
}
