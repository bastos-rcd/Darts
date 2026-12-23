import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Session } from '@darts/shared';

export type CurrentSession = Pick<Session, 'id' | 'name'>;

interface SessionState {
  session: CurrentSession | null;
  select: (session: CurrentSession | null) => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      session: null,
      select: (session) => set({ session }),
    }),
    { name: 'darts-session' },
  ),
);

export const useSessionId = () =>
  useSessionStore((state) => state.session?.id ?? '');
