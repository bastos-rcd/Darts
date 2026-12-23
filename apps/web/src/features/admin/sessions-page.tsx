import { AddNameForm } from '@/components/add-name-form';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { useAdminSessions, useCreateSession } from '@/features/admin/api';
import { SessionItem } from '@/features/admin/session-item';

export function SessionsPage() {
  const sessions = useAdminSessions();
  const create = useCreateSession();

  return (
    <Page title="Sessions">
      <AddNameForm
        label="Nouvelle session"
        submitLabel="Créer la session"
        onAdd={create.mutateAsync}
      />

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
