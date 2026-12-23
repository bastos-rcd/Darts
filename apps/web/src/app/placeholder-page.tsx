import type { ReactNode } from 'react';

import { Notice } from '@/components/notice';
import { Page } from '@/components/page';

interface Props {
  title: string;
  action?: ReactNode;
}

export function PlaceholderPage({ title, action }: Props) {
  return (
    <Page title={title} action={action}>
      <Notice>Bientôt disponible.</Notice>
    </Page>
  );
}
