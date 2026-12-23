import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { NavLink } from 'react-router';

import { cn } from '@/lib/cn';

export const navItemClass =
  'flex min-h-14 flex-1 flex-col items-center justify-center gap-1 rounded-2xl text-xs transition active:scale-95';

interface Props {
  links: { to: string; label: string; icon: LucideIcon }[];
  children?: ReactNode;
}

export function BottomNav({ links, children }: Props) {
  return (
    <nav className="m-3 flex gap-1 rounded-3xl bg-surface p-1.5">
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            cn(
              navItemClass,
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
      {children}
    </nav>
  );
}
