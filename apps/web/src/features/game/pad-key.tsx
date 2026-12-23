import type { ComponentProps } from 'react';

import { cn } from '@/lib/cn';

export function PadKey({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={cn(
        'flex min-h-11 touch-manipulation items-center justify-center rounded-xl bg-surface text-lg font-bold transition select-none focus-visible:outline-2 focus-visible:outline-brand-purple active:scale-90 disabled:opacity-30',
        className,
      )}
      {...props}
    />
  );
}
