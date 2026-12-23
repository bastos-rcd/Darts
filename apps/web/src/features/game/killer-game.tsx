import type { Throw } from '@darts/game-engine';

import { GameScreen } from '@/features/game/game-screen';
import { KillerPad } from '@/features/game/killer-pad';
import { KillerScoreboard } from '@/features/game/killer-scoreboard';
import { NumberPicker } from '@/features/game/number-picker';
import { killerState } from '@/features/game/rules';
import { useGameStore, type CurrentGame } from '@/features/game/store';
import { useAnnouncer } from '@/features/messages/use-announcer';

export function KillerGame({ game }: { game: CurrentGame }) {
  const chooseNumber = useGameStore((state) => state.chooseNumber);
  const removeNumber = useGameStore((state) => state.removeNumber);
  const addThrow = useGameStore((state) => state.addThrow);
  const undo = useGameStore((state) => state.undo);

  const chooser = game.players[game.numbers.length];
  const state = killerState(game);
  const announce = useAnnouncer('KILLER', game.players);

  const handleThrow = (dart: Throw) => {
    addThrow(dart);
    announce(killerState({ ...game, throws: [...game.throws, dart] }).event);
  };

  return (
    <GameScreen
      game={game}
      title="Killer"
      isOver={!chooser && !state.currentId}
      canSave={!chooser}
      saveWarning="Le vainqueur est le seul survivant, sinon le killer qui a le plus de vies."
      renderControls={(saving) =>
        chooser ? (
          <NumberPicker
            taken={game.numbers}
            onChoose={chooseNumber}
            onUndo={removeNumber}
          />
        ) : (
          <KillerPad
            players={game.players}
            state={state}
            disabled={saving}
            canUndo={game.throws.length > 0 && !saving}
            onThrow={handleThrow}
            onUndo={undo}
          />
        )
      }
    >
      {chooser ? (
        <>
          <p className="my-auto text-center text-2xl font-bold">
            {chooser.name}, choisis ton numéro
          </p>
          <ul className="flex flex-wrap justify-center gap-2">
            {game.numbers.map((number, i) => (
              <li key={number} className="rounded-xl bg-surface px-3 py-2">
                {game.players[i]?.name} <strong>#{number}</strong>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <KillerScoreboard players={game.players} state={state} />
      )}
    </GameScreen>
  );
}
