import { Notice } from '@/components/notice';
import { Page } from '@/components/page';

export function PlaceholderPage({ title }: { title: string }) {
  return (
    <Page title={title}>
      <Notice>Bientôt disponible.</Notice>
    </Page>
  );
}
