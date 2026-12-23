import { Undo2 } from 'lucide-react';

import { PadKey } from '@/features/game/pad-key';

interface Props {
  taken: number[];
  onChoose: (number: number) => void;
  onUndo: () => void;
}

export function NumberPicker({ taken, onChoose, onUndo }: Props) {
  return (
    <div className="grid grid-cols-5 gap-1.5">
      {Array.from({ length: 20 }, (_, i) => i + 1).map((number) => (
        <PadKey
          key={number}
          disabled={taken.includes(number)}
          onClick={() => onChoose(number)}
        >
          {number}
        </PadKey>
      ))}
      <PadKey
        className="col-span-5 gap-2 text-base"
        disabled={taken.length === 0}
        onClick={onUndo}
      >
        <Undo2 aria-hidden className="size-5" />
        Annuler le dernier choix
      </PadKey>
    </div>
  );
}
