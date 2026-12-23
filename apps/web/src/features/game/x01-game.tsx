import type { Throw } from '@darts/game-engine';

import { CheckoutHints } from '@/features/game/checkout-hints';
import { DartPad } from '@/features/game/dart-pad';
import { GameScreen } from '@/features/game/game-screen';
import { x01State } from '@/features/game/rules';
import { Scoreboard } from '@/features/game/scoreboard';
import { useGameStore, type CurrentGame } from '@/features/game/store';
import { useAnnouncer } from '@/features/messages/use-announcer';

export function X01Game({ game }: { game: CurrentGame }) {
  const addThrow = useGameStore((state) => state.addThrow);
  const undo = useGameStore((state) => state.undo);
  const state = x01State(game);
  const current = state.players.find(({ id }) => id === state.currentId);
  const announce = useAnnouncer('X01', game.players);

  const handleThrow = (dart: Throw) => {
    addThrow(dart);
    announce(x01State({ ...game, throws: [...game.throws, dart] }).event);
  };

  return (
    <GameScreen
      game={game}
      title={`Partie en ${game.type}`}
      isOver={!current}
      saveWarning="Les joueurs qui n'ont pas fini ne marquent aucun point."
      renderControls={(saving) =>
        current && (
          <div className="flex flex-col gap-2">
            <CheckoutHints
              remaining={current.remaining}
              dartsLeft={state.dartsLeft}
            />
            <DartPad
              disabled={saving}
              canUndo={game.throws.length > 0 && !saving}
              onThrow={handleThrow}
              onUndo={undo}
            />
          </div>
        )
      }
    >
      <Scoreboard players={game.players} state={state} />
    </GameScreen>
  );
}
