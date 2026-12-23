import type { ReactNode } from 'react';

interface Props {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}

export function Page({ title, action, children }: Props) {
  return (
    <section className="flex min-h-0 flex-1 flex-col">
      <header className="flex items-center justify-between gap-4 border-b-2 border-brand-purple p-4">
        <h1 className="text-2xl font-bold">{title}</h1>
        {action}
      </header>
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4">
        {children}
      </div>
    </section>
  );
}
