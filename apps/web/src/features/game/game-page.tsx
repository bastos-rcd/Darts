import { EllipsisVertical, Save, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { playX01 } from '@darts/game-engine';

import { Button } from '@/components/button';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { IconButton } from '@/components/icon-button';
import { Modal } from '@/components/modal';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { useSaveGame } from '@/features/game/api';
import { CheckoutHints } from '@/features/game/checkout-hints';
import { DartPad } from '@/features/game/dart-pad';
import { Scoreboard } from '@/features/game/scoreboard';
import { useGameStore, type CurrentGame } from '@/features/game/store';

type View = 'menu' | 'save' | 'abandon' | null;

export function GamePage({ game }: { game: CurrentGame }) {
  const addThrow = useGameStore((state) => state.addThrow);
  const undo = useGameStore((state) => state.undo);
  const end = useGameStore((state) => state.end);
  const save = useSaveGame();
  const navigate = useNavigate();
  const [view, setView] = useState<View>(null);
  const close = () => setView(null);

  const state = playX01(
    Number(game.type),
    game.players.map((player) => player.id),
    game.throws,
  );
  const current = state.players.find(({ id }) => id === state.currentId);
  const canUndo = game.throws.length > 0 && !save.isPending;

  const handleSave = () =>
    save.mutate(game, {
      onSuccess: () => {
        end();
        navigate('/ranking');
      },
    });

  return (
    <Page
      title={`Partie en ${game.type}`}
      action={
        <IconButton
          label="Actions sur la partie"
          icon={EllipsisVertical}
          onClick={() => setView('menu')}
        />
      }
      footer={
        current ? (
          <div className="flex flex-col gap-2">
            <CheckoutHints
              remaining={current.remaining}
              dartsLeft={state.dartsLeft}
            />
            <DartPad
              disabled={save.isPending}
              canUndo={canUndo}
              onThrow={addThrow}
              onUndo={undo}
            />
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <p className="text-center text-xl font-bold">Partie terminée !</p>
            <Button disabled={save.isPending} onClick={handleSave}>
              <Save aria-hidden className="size-5" />
              Enregistrer la partie
            </Button>
            <Button variant="ghost" disabled={!canUndo} onClick={undo}>
              Annuler la dernière fléchette
            </Button>
          </div>
        )
      }
    >
      {save.error && <Notice tone="error">{save.error.message}</Notice>}
      <Scoreboard players={game.players} state={state} />

      <Modal open={view === 'menu'} title="Partie en cours" onClose={close}>
        <div className="flex flex-col gap-2">
          <Button variant="ghost" onClick={() => setView('save')}>
            <Save aria-hidden />
            Arrêter et enregistrer
          </Button>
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
        Les joueurs qui n'ont pas fini ne marquent aucun point.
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
