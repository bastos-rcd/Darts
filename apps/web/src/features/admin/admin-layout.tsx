import { LogOut, MessageSquare, Users } from 'lucide-react';
import { Outlet } from 'react-router';

import { BottomNav, navItemClass } from '@/components/bottom-nav';
import { Notice } from '@/components/notice';
import { useIsAdmin, useLogout } from '@/features/admin/api';
import { LoginPage } from '@/features/admin/login-page';
import { cn } from '@/lib/cn';

const links = [
  { to: '/admin', label: 'Sessions', icon: Users },
  { to: '/admin/messages', label: 'Messages', icon: MessageSquare },
];

export function AdminLayout() {
  const { data: isAdmin, error, isPending } = useIsAdmin();
  const logout = useLogout();

  if (isPending) return <p className="m-auto">Chargement...</p>;
  if (error) return <Notice tone="error">{error.message}</Notice>;
  if (!isAdmin) return <LoginPage />;

  return (
    <>
      <Outlet />
      <BottomNav links={links}>
        <button
          type="button"
          onClick={() => logout.mutate()}
          className={cn(navItemClass, 'text-brand-pastel')}
        >
          <LogOut aria-hidden className="size-6" />
          Quitter
        </button>
      </BottomNav>
    </>
  );
}
