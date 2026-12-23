import { useEffect, useRef, type ReactNode } from 'react';

import { Button } from '@/components/button';

interface Props {
  open: boolean;
  title: string;
  children?: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel,
  onConfirm,
  onCancel,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onCancel}
      className="m-auto w-[min(90vw,22rem)] border border-brand-purple bg-brand-dark p-4 text-white backdrop:bg-black/70"
    >
      <h2 className="text-xl font-bold">{title}</h2>
      {children && <div className="mt-2">{children}</div>}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button variant="ghost" onClick={onCancel}>
          Annuler
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}
