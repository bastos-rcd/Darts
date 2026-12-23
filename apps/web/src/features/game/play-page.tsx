import { KillerGame } from '@/features/game/killer-game';
import { SetupPage } from '@/features/game/setup-page';
import { useGameStore } from '@/features/game/store';
import { X01Game } from '@/features/game/x01-game';
import { useSessionId } from '@/features/session/store';

export function PlayPage() {
  const sessionId = useSessionId();
  const game = useGameStore((state) => state.game);

  if (game?.sessionId !== sessionId) return <SetupPage />;

  return game.type === 'killer' ? (
    <KillerGame game={game} />
  ) : (
    <X01Game game={game} />
  );
}
