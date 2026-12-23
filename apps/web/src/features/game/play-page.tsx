import { GamePage } from '@/features/game/game-page';
import { SetupPage } from '@/features/game/setup-page';
import { useGameStore } from '@/features/game/store';
import { useSessionId } from '@/features/session/store';

export function PlayPage() {
  const sessionId = useSessionId();
  const game = useGameStore((state) => state.game);

  return game?.sessionId === sessionId ? (
    <GamePage game={game} />
  ) : (
    <SetupPage />
  );
}
