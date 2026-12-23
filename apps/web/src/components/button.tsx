import type { ComponentProps } from 'react';

import { cn } from '@/lib/cn';

const variants = {
  primary: 'bg-accent-yellow text-brand-dark',
  secondary: 'bg-brand-pastel text-brand-dark',
  danger: 'bg-error text-brand-dark',
  ghost: 'bg-surface text-white',
};

type Props = ComponentProps<'button'> & { variant?: keyof typeof variants };

export function Button({
  variant = 'primary',
  type = 'button',
  className,
  ...props
}: Props) {
  return (
    <button
      type={type}
      className={cn(
        'flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple active:scale-95 disabled:opacity-40',
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
