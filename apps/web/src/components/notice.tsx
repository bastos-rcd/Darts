import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

const tones = {
  info: 'bg-info/15 text-info',
  success: 'bg-success/15 text-success',
  error: 'bg-error/15 text-error',
};

interface Props {
  tone?: keyof typeof tones;
  children: ReactNode;
}

export function Notice({ tone = 'info', children }: Props) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn('animate-fade-up rounded-xl p-4', tones[tone])}
    >
      {children}
    </p>
  );
}
