import { LogOut } from 'lucide-react';
import { Outlet } from 'react-router';

import { IconButton } from '@/components/icon-button';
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
      <nav className="flex justify-end border-t border-brand-pastel/20">
        <IconButton
          label="Se déconnecter"
          icon={LogOut}
          onClick={() => logout.mutate()}
        />
      </nav>
    </>
  );
}
