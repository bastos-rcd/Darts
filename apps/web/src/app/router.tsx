import { createBrowserRouter, Navigate } from 'react-router';

import { AppLayout } from '@/app/app-layout';
import { PlaceholderPage } from '@/app/placeholder-page';
import { RootLayout } from '@/app/root-layout';
import { PlayersPage } from '@/features/players/players-page';
import { SessionSwitch } from '@/features/session/session-switch';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    hydrateFallbackElement: <p className="m-auto">Chargement...</p>,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: '/',
            element: (
              <PlaceholderPage title="Jouer" action={<SessionSwitch />} />
            ),
          },
          { path: '/players', element: <PlayersPage /> },
          { path: '/ranking', element: <PlaceholderPage title="Classement" /> },
          { path: '/history', element: <PlaceholderPage title="Historique" /> },
        ],
      },
      {
        path: '/admin',
        lazy: async () => ({
          Component: (await import('@/features/admin/admin-layout'))
            .AdminLayout,
        }),
        children: [
          {
            index: true,
            lazy: async () => ({
              Component: (await import('@/features/admin/sessions-page'))
                .SessionsPage,
            }),
          },
          {
            path: 'messages',
            lazy: async () => ({
              Component: (await import('@/features/admin/messages-page'))
                .MessagesPage,
            }),
          },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
