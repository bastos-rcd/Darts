import { History, Target, Trophy, Users } from 'lucide-react';
import { NavLink, Outlet } from 'react-router';

import { cn } from '@/lib/cn';

const links = [
  { to: '/', label: 'Jouer', icon: Target },
  { to: '/players', label: 'Joueurs', icon: Users },
  { to: '/ranking', label: 'Classement', icon: Trophy },
  { to: '/history', label: 'Historique', icon: History },
];

export function AppLayout() {
  return (
    <>
      <Outlet />
      <nav className="grid grid-cols-4 border-t border-brand-pastel/20">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex min-h-16 flex-col items-center justify-center gap-1 text-xs',
                isActive ? 'text-accent-yellow' : 'text-brand-pastel',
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
