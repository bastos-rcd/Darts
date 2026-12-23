import { Plus } from 'lucide-react';
import { useState, type FormEvent } from 'react';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { TextField } from '@/components/text-field';
import { useAction } from '@/lib/use-action';

interface Props {
  label: string;
  submitLabel: string;
  onAdd: (name: string) => Promise<unknown>;
}

export function AddNameForm({ label, submitLabel, onAdd }: Props) {
  const [name, setName] = useState('');
  const { run, error, pending } = useAction();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (await run(() => onAdd(name))) setName('');
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <TextField
            label={label}
            required
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <Button
          type="submit"
          aria-label={submitLabel}
          className="size-12 px-0"
          disabled={pending}
        >
          <Plus aria-hidden />
        </Button>
      </form>
      {error && <Notice tone="error">{error}</Notice>}
    </>
  );
}
