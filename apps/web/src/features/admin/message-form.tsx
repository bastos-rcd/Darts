import { useState, type FormEvent } from 'react';

import {
  MESSAGE_EVENTS_BY_TYPE,
  MESSAGE_TYPES,
  type MessageEvent,
  type MessageInput,
  type MessageType,
} from '@darts/shared';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { SelectField } from '@/components/select-field';
import { TextField } from '@/components/text-field';
import {
  EVENT_LABELS,
  EVENTS_WITH_SCORE,
  TYPE_LABELS,
} from '@/features/messages/labels';
import { useAction } from '@/lib/use-action';

interface Props {
  initial: MessageInput;
  onSubmit: (input: MessageInput) => Promise<unknown>;
  onDone: () => void;
}

export function MessageForm({ initial, onSubmit, onDone }: Props) {
  const [input, setInput] = useState(initial);
  const { run, error, pending } = useAction();
  const events: readonly MessageEvent[] = MESSAGE_EVENTS_BY_TYPE[input.type];

  const changeType = (type: MessageType) =>
    setInput({ ...input, type, event: MESSAGE_EVENTS_BY_TYPE[type][0] });

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (await run(() => onSubmit(input))) onDone();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <SelectField
          label="Type"
          value={input.type}
          options={MESSAGE_TYPES.map((value) => ({
            value,
            label: TYPE_LABELS[value],
          }))}
          onChange={changeType}
        />
        <SelectField
          label="Événement"
          value={input.event}
          options={events.map((value) => ({
            value,
            label: EVENT_LABELS[value],
          }))}
          onChange={(event) => setInput({ ...input, event })}
        />
      </div>
      <TextField
        label="Message"
        required
        maxLength={255}
        value={input.text}
        onChange={(e) => setInput({ ...input, text: e.target.value })}
      />
      <p className="text-sm text-brand-pastel">
        {'{player}'} sera remplacé par le nom du joueur
        {EVENTS_WITH_SCORE.includes(input.event) &&
          ', {score} par le score du tour'}
        .
      </p>
      {error && <Notice tone="error">{error}</Notice>}
      <Button type="submit" disabled={pending}>
        Enregistrer
      </Button>
    </form>
  );
}
