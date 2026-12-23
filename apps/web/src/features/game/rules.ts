import { killerRank, playKiller, playX01, x01Rank } from '@darts/game-engine';

import type { CurrentGame } from '@/features/game/store';

export const x01State = ({ type, players, throws }: CurrentGame) =>
  playX01(
    Number(type),
    players.map(({ id }) => id),
    throws,
  );

export const killerState = ({ players, numbers, throws }: CurrentGame) =>
  playKiller(
    players.map(({ id }, i) => ({ id, number: numbers[i] ?? 0 })),
    throws,
  );

export const gameRank = (game: CurrentGame) =>
  game.type === 'killer'
    ? killerRank(killerState(game))
    : x01Rank(x01State(game));
