import { useId } from 'react';

interface Props<T extends string> {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
}: Props<T>) {
  const id = useId();

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold text-brand-pastel">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="min-h-12 w-full rounded-xl border-2 border-transparent bg-surface px-3 text-base scheme-dark outline-none focus:border-brand-purple"
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-surface-raised"
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
