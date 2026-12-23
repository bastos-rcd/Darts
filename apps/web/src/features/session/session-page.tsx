import { ChevronRight, Settings } from 'lucide-react';
import { Link } from 'react-router';

import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { useSessions } from '@/features/session/api';
import { useSessionStore } from '@/features/session/store';

export function SessionPage() {
  const { data, error, isPending } = useSessions();
  const select = useSessionStore((state) => state.select);

  return (
    <Page title="Qui joue ?">
      {isPending && <p>Chargement...</p>}
      {error && <Notice tone="error">{error.message}</Notice>}
      {data?.length === 0 && <Notice>Aucune session disponible.</Notice>}

      <ul className="flex flex-col gap-3">
        {data?.map((session) => (
          <li key={session.id}>
            <button
              type="button"
              onClick={() => select(session)}
              className="flex w-full items-center gap-3 rounded-2xl bg-surface p-3 text-left transition focus-visible:outline-2 focus-visible:outline-brand-purple active:scale-95"
            >
              <span
                aria-hidden
                className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-purple text-lg font-bold uppercase"
              >
                {session.name[0]}
              </span>
              <span className="min-w-0 flex-1 truncate font-bold">
                {session.name}
              </span>
              <ChevronRight aria-hidden className="text-brand-pastel" />
            </button>
          </li>
        ))}
      </ul>

      <Link
        to="/admin"
        className="mt-auto flex items-center gap-2 self-center p-3 text-brand-pastel"
      >
        <Settings aria-hidden className="size-5" />
        Administration
      </Link>
    </Page>
  );
}
