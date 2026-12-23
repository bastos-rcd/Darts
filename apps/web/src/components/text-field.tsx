import { useId, type ComponentProps } from 'react';

type Props = ComponentProps<'input'> & { label: string };

export function TextField({ label, ...props }: Props) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-bold">
        {label}
      </label>
      <input
        id={id}
        className="min-h-12 border border-brand-pastel/40 bg-transparent px-3 text-base outline-none focus:border-brand-purple"
        {...props}
      />
    </div>
  );
}
