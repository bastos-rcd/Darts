import { useId, type ComponentProps } from 'react';

type Props = ComponentProps<'input'> & { label: string };

export function TextField({ label, ...props }: Props) {
  const id = useId();

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold text-brand-pastel">
        {label}
      </label>
      <input
        id={id}
        className="min-h-12 w-full rounded-xl border-2 border-transparent bg-surface px-4 text-base outline-none focus:border-brand-purple"
        {...props}
      />
    </div>
  );
}
