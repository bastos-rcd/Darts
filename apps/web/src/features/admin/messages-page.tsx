import { Plus } from 'lucide-react';
import { useState } from 'react';

import {
  MESSAGE_EVENTS,
  MESSAGE_EVENTS_BY_TYPE,
  MESSAGE_TYPES,
  type MessageEvent,
  type MessageType,
} from '@darts/shared';

import { IconButton } from '@/components/icon-button';
import { Modal } from '@/components/modal';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { SelectField } from '@/components/select-field';
import { MessageForm } from '@/features/admin/message-form';
import { MessageItem } from '@/features/admin/message-item';
import { useCreateMessage } from '@/features/admin/messages-api';
import { useMessages } from '@/features/messages/api';
import { EVENT_LABELS, TYPE_LABELS } from '@/features/messages/labels';

export function MessagesPage() {
  const [type, setType] = useState<MessageType | 'ALL'>('ALL');
  const [event, setEvent] = useState<MessageEvent | 'ALL'>('ALL');
  const [adding, setAdding] = useState(false);
  const messages = useMessages();
  const create = useCreateMessage();

  const events: readonly MessageEvent[] =
    type === 'ALL' ? MESSAGE_EVENTS : MESSAGE_EVENTS_BY_TYPE[type];
  const visible = messages.data?.filter(
    (message) =>
      (type === 'ALL' || message.type === type) &&
      (event === 'ALL' || message.event === event),
  );

  const defaultType =
    type !== 'ALL'
      ? type
      : (MESSAGE_TYPES.find((value) =>
          (MESSAGE_EVENTS_BY_TYPE[value] as readonly string[]).includes(event),
        ) ?? 'X01');
  const defaultEvent =
    event !== 'ALL' ? event : MESSAGE_EVENTS_BY_TYPE[defaultType][0];

  return (
    <Page
      title="Messages"
      action={
        <IconButton
          label="Ajouter un message"
          icon={Plus}
          className="bg-accent-yellow text-brand-dark active:bg-accent-yellow"
          onClick={() => setAdding(true)}
        />
      }
    >
      <div className="grid grid-cols-2 gap-3">
        <SelectField
          label="Type"
          value={type}
          options={[
            { value: 'ALL', label: 'Tous' },
            ...MESSAGE_TYPES.map((value) => ({
              value,
              label: TYPE_LABELS[value],
            })),
          ]}
          onChange={(value) => {
            setType(value);
            setEvent('ALL');
          }}
        />
        <SelectField
          label="Événement"
          value={event}
          options={[
            { value: 'ALL', label: 'Tous' },
            ...events.map((value) => ({ value, label: EVENT_LABELS[value] })),
          ]}
          onChange={setEvent}
        />
      </div>

      {messages.isPending && <p>Chargement...</p>}
      {messages.error && <Notice tone="error">{messages.error.message}</Notice>}
      {visible?.length === 0 && <Notice>Aucun message.</Notice>}

      <ul className="flex flex-col gap-3">
        {visible?.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}
      </ul>

      <Modal
        open={adding}
        title="Nouveau message"
        onClose={() => setAdding(false)}
      >
        <MessageForm
          initial={{ type: defaultType, event: defaultEvent, text: '' }}
          onSubmit={create.mutateAsync}
          onDone={() => setAdding(false)}
        />
      </Modal>
    </Page>
  );
}
