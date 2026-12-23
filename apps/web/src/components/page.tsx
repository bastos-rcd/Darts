import type { ReactNode } from 'react';

interface Props {
  title: string;
  action?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

export function Page({ title, action, footer, children }: Props) {
  return (
    <section className="flex min-h-0 flex-1 flex-col">
      <header className="flex items-center justify-between gap-4 px-4 pt-6 pb-2">
        <h1 className="text-3xl font-bold">{title}</h1>
        {action}
      </header>
      <div className="flex min-h-0 flex-1 animate-fade-up flex-col gap-4 overflow-y-auto p-4">
        {children}
      </div>
      {footer && <footer className="flex flex-col px-4 pt-2">{footer}</footer>}
    </section>
  );
}
