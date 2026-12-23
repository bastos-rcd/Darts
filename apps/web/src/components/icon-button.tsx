import type { LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/cn';

type Props = ComponentProps<'button'> & { label: string; icon: LucideIcon };

export function IconButton({
  label,
  icon: Icon,
  className,
  type = 'button',
  ...props
}: Props) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'flex size-12 shrink-0 items-center justify-center rounded-xl transition focus-visible:outline-2 focus-visible:outline-brand-purple active:scale-90 active:bg-surface disabled:opacity-40',
        className,
      )}
      {...props}
    >
      <Icon aria-hidden className="size-6" />
    </button>
  );
}
