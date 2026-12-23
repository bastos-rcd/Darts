import { ArrowLeftRight } from 'lucide-react';

import { useSessionStore } from '@/features/session/store';

export function SessionSwitch() {
  const session = useSessionStore((state) => state.session);
  const select = useSessionStore((state) => state.select);

  return (
    <button
      type="button"
      onClick={() => select(null)}
      aria-label={`Changer de session (${session?.name})`}
      className="flex min-h-11 min-w-0 items-center gap-2 rounded-xl bg-surface px-3 transition focus-visible:outline-2 focus-visible:outline-brand-purple active:scale-95"
    >
      <span className="max-w-32 truncate">{session?.name}</span>
      <ArrowLeftRight aria-hidden className="size-4 shrink-0" />
    </button>
  );
}
