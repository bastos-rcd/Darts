import { History, Target, Trophy, Users } from 'lucide-react';
import { NavLink, Outlet } from 'react-router';

import { SessionPage } from '@/features/session/session-page';
import { useCurrentSession } from '@/features/session/use-current-session';
import { cn } from '@/lib/cn';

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
      <nav className="m-3 grid grid-cols-4 gap-1 rounded-3xl bg-surface p-1.5">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-xs transition active:scale-95',
                isActive
                  ? 'bg-accent-yellow font-bold text-brand-dark'
                  : 'text-brand-pastel',
              )
            }
          >
            <Icon aria-hidden className="size-6" />
            {label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
