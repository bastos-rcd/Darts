import { LogOut } from 'lucide-react';
import { Outlet } from 'react-router';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { useIsAdmin, useLogout } from '@/features/admin/api';
import { LoginPage } from '@/features/admin/login-page';

export function AdminLayout() {
  const { data: isAdmin, error, isPending } = useIsAdmin();
  const logout = useLogout();

  if (isPending) return <p className="m-auto">Chargement...</p>;
  if (error) return <Notice tone="error">{error.message}</Notice>;
  if (!isAdmin) return <LoginPage />;

  return (
    <>
      <Outlet />
      <nav className="m-3 rounded-3xl bg-surface p-1.5">
        <Button
          variant="ghost"
          className="w-full bg-transparent"
          onClick={() => logout.mutate()}
        >
          <LogOut aria-hidden />
          Se déconnecter
        </Button>
      </nav>
    </>
  );
}
