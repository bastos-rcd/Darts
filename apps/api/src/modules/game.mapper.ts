import type { GameType } from '@darts/shared';

import type { Game, GameType as DbGameType } from '@/generated/prisma/client';

export const toDbGameType = {
  '201': 'X201',
  '301': 'X301',
  '501': 'X501',
  killer: 'KILLER',
} as const satisfies Record<GameType, DbGameType>;

const fromDbGameType = {
  X201: '201',
  X301: '301',
  X501: '501',
  KILLER: 'killer',
} as const satisfies Record<DbGameType, GameType>;

export const toGame = (game: Game) => ({
  ...game,
  type: fromDbGameType[game.type],
});
