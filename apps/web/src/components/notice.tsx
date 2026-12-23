import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

const tones = {
  info: 'border-info text-info',
  success: 'border-success text-success',
  error: 'border-error text-error',
};

interface Props {
  tone?: keyof typeof tones;
  children: ReactNode;
}

export function Notice({ tone = 'info', children }: Props) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn('border-l-4 p-3', tones[tone])}
    >
      {children}
    </p>
  );
}
