import { createBrowserRouter, Navigate } from 'react-router';

import { AppLayout } from '@/app/app-layout';
import { PlaceholderPage } from '@/app/placeholder-page';
import { RootLayout } from '@/app/root-layout';
import { PlayPage } from '@/features/game/play-page';
import { PlayersPage } from '@/features/players/players-page';
import { RankingPage } from '@/features/ranking/ranking-page';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    hydrateFallbackElement: <p className="m-auto">Chargement...</p>,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <PlayPage /> },
          { path: '/players', element: <PlayersPage /> },
          { path: '/ranking', element: <RankingPage /> },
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
