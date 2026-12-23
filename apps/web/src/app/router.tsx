import { createBrowserRouter, Navigate } from 'react-router';

import { AppLayout } from '@/app/app-layout';
import { PlaceholderPage } from '@/app/placeholder-page';
import { RootLayout } from '@/app/root-layout';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <PlaceholderPage title="Jouer" /> },
          { path: '/players', element: <PlaceholderPage title="Joueurs" /> },
          { path: '/ranking', element: <PlaceholderPage title="Classement" /> },
          { path: '/history', element: <PlaceholderPage title="Historique" /> },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
