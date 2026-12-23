import { useEffect, useRef, type ReactNode } from 'react';

import { cn } from '@/lib/cn';

interface Props {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ open, title, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => open && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={cn(
        'mx-auto mt-auto mb-0 w-full max-w-md animate-fade-up rounded-t-3xl bg-surface-raised p-0 text-white backdrop:bg-black/70 sm:my-auto sm:rounded-3xl',
      )}
    >
      {open && (
        <div className="flex flex-col gap-4 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <h2 className="text-xl font-bold">{title}</h2>
          {children}
        </div>
      )}
    </dialog>
  );
}
