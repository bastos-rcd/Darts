import { Plus } from 'lucide-react';
import { useState, type FormEvent } from 'react';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { TextField } from '@/components/text-field';
import { useAdminSessions, useCreateSession } from '@/features/admin/api';
import { SessionItem } from '@/features/admin/session-item';

export function SessionsPage() {
  const [name, setName] = useState('');
  const sessions = useAdminSessions();
  const create = useCreateSession();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    create.mutate(name, { onSuccess: () => setName('') });
  };

  return (
    <Page title="Sessions">
      <form onSubmit={handleSubmit} className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <TextField
            label="Nouvelle session"
            required
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <Button
          type="submit"
          aria-label="Créer la session"
          className="size-12 px-0"
          disabled={create.isPending}
        >
          <Plus aria-hidden />
        </Button>
      </form>

      {create.error && <Notice tone="error">{create.error.message}</Notice>}
      {sessions.error && <Notice tone="error">{sessions.error.message}</Notice>}
      {sessions.data?.length === 0 && <Notice>Aucune session.</Notice>}

      <ul className="flex flex-col gap-3">
        {sessions.data?.map((session) => (
          <SessionItem key={session.id} session={session} />
        ))}
      </ul>
    </Page>
  );
}
