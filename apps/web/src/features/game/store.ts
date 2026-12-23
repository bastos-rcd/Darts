import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { GameType, Player } from '@darts/shared';
import type { Throw } from '@darts/game-engine';

import { uuid } from '@/lib/uuid';

export type GamePlayer = Pick<Player, 'id' | 'name'>;

export interface CurrentGame {
  id: string;
  sessionId: string;
  type: GameType;
  players: GamePlayer[];
  numbers: number[];
  throws: Throw[];
}

interface GameState {
  type: GameType;
  game: CurrentGame | null;
  setType: (type: GameType) => void;
  start: (sessionId: string, players: GamePlayer[]) => void;
  chooseNumber: (number: number) => void;
  removeNumber: () => void;
  addThrow: (dart: Throw) => void;
  undo: () => void;
  end: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      type: '301',
      game: null,
      setType: (type) => set({ type }),
      start: (sessionId, players) =>
        set(({ type }) => ({
          game: {
            id: uuid(),
            sessionId,
            type,
            players,
            numbers: [],
            throws: [],
          },
        })),
      chooseNumber: (number) =>
        set(({ game }) => ({
          game: game && { ...game, numbers: [...game.numbers, number] },
        })),
      removeNumber: () =>
        set(({ game }) => ({
          game: game && { ...game, numbers: game.numbers.slice(0, -1) },
        })),
      addThrow: (dart) =>
        set(({ game }) => ({
          game: game && { ...game, throws: [...game.throws, dart] },
        })),
      undo: () =>
        set(({ game }) => ({
          game: game && { ...game, throws: game.throws.slice(0, -1) },
        })),
      end: () => set({ game: null }),
    }),
    { name: 'darts-game' },
  ),
);
