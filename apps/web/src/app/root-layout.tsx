import { Outlet } from 'react-router';

export function RootLayout() {
  return (
    <div className="mx-auto flex h-dvh w-full max-w-md flex-col overflow-hidden pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <Outlet />
    </div>
  );
}
