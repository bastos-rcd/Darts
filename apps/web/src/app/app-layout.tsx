import { History, Target, Trophy, Users } from 'lucide-react';
import { Outlet } from 'react-router';

import { BottomNav } from '@/components/bottom-nav';
import { SessionPage } from '@/features/session/session-page';
import { useCurrentSession } from '@/features/session/use-current-session';

const links = [
  { to: '/', label: 'Jouer', icon: Target },
  { to: '/players', label: 'Joueurs', icon: Users },
  { to: '/ranking', label: 'Classement', icon: Trophy },
  { to: '/history', label: 'Historique', icon: History },
];

export function AppLayout() {
  const session = useCurrentSession();

  if (!session) return <SessionPage />;

  return (
    <>
      <Outlet />
      <BottomNav links={links} />
    </>
  );
}
