import { EllipsisVertical, Save, Trash2 } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router';

import { Button } from '@/components/button';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { IconButton } from '@/components/icon-button';
import { Modal } from '@/components/modal';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { useSaveGame } from '@/features/game/api';
import { useGameStore, type CurrentGame } from '@/features/game/store';

type View = 'menu' | 'save' | 'abandon' | null;

interface Props {
  game: CurrentGame;
  title: string;
  isOver: boolean;
  canSave?: boolean;
  saveWarning: string;
  renderControls: (saving: boolean) => ReactNode;
  children: ReactNode;
}

export function GameScreen({
  game,
  title,
  isOver,
  canSave = true,
  saveWarning,
  renderControls,
  children,
}: Props) {
  const undo = useGameStore((state) => state.undo);
  const end = useGameStore((state) => state.end);
  const save = useSaveGame();
  const navigate = useNavigate();
  const [view, setView] = useState<View>(null);
  const close = () => setView(null);

  const handleSave = () =>
    save.mutate(game, {
      onSuccess: () => {
        end();
        navigate('/ranking');
      },
    });

  return (
    <Page
      title={title}
      action={
        <IconButton
          label="Actions sur la partie"
          icon={EllipsisVertical}
          onClick={() => setView('menu')}
        />
      }
      footer={
        isOver ? (
          <div className="flex flex-col gap-2">
            <p className="text-center text-xl font-bold">Partie terminée !</p>
            <Button disabled={save.isPending} onClick={handleSave}>
              <Save aria-hidden className="size-5" />
              Enregistrer la partie
            </Button>
            <Button variant="ghost" disabled={save.isPending} onClick={undo}>
              Annuler la dernière fléchette
            </Button>
          </div>
        ) : (
          renderControls(save.isPending)
        )
      }
    >
      {save.error && <Notice tone="error">{save.error.message}</Notice>}
      {children}

      <Modal open={view === 'menu'} title="Partie en cours" onClose={close}>
        <div className="flex flex-col gap-2">
          {canSave && (
            <Button variant="ghost" onClick={() => setView('save')}>
              <Save aria-hidden />
              Arrêter et enregistrer
            </Button>
          )}
          <Button variant="danger" onClick={() => setView('abandon')}>
            <Trash2 aria-hidden />
            Abandonner
          </Button>
        </div>
      </Modal>

      <ConfirmDialog
        open={view === 'save'}
        title="Arrêter et enregistrer ?"
        confirmLabel="Enregistrer"
        onCancel={close}
        onConfirm={() => {
          close();
          handleSave();
        }}
      >
        {saveWarning}
      </ConfirmDialog>

      <ConfirmDialog
        open={view === 'abandon'}
        title="Abandonner la partie ?"
        confirmLabel="Abandonner"
        onCancel={close}
        onConfirm={end}
      >
        Elle ne sera pas enregistrée.
      </ConfirmDialog>
    </Page>
  );
}
