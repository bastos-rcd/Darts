import { throwLabel, type Throw } from './darts';

const DARTS_PER_TURN = 3;
const MAX_HITS = 3;
const MAX_LIVES = 3;
const WINNER_POINTS = 3;

export interface KillerEntry {
  id: string;
  number: number;
}

export interface KillerPlayer extends KillerEntry {
  hits: number;
  isKiller: boolean;
  lives: number;
  turn: string[];
}

export interface KillerEvent {
  type: 'hit' | 'attack' | 'die';
  playerId: string;
}

export interface KillerState {
  players: KillerPlayer[];
  currentId: string | null;
  event: KillerEvent | null;
}

export function playKiller(
  entries: KillerEntry[],
  throws: Throw[],
): KillerState {
  const players: KillerPlayer[] = entries.map((entry) => ({
    ...entry,
    hits: 0,
    isKiller: false,
    lives: MAX_LIVES,
    turn: [],
  }));
  const isOver = () => players.filter(({ lives }) => lives > 0).length <= 1;
  let index = 0;
  let thrown = 0;
  let event: KillerEvent | null = null;

  for (const dart of throws) {
    const thrower = players[index];
    if (!thrower || isOver()) break;

    if (thrown === 0) thrower.turn = [];
    thrower.turn.push(throwLabel(dart));
    thrown += 1;
    event = null;

    if (dart.value === thrower.number) {
      if (!thrower.isKiller) {
        thrower.hits = Math.min(MAX_HITS, thrower.hits + dart.multiplier);
        thrower.isKiller = thrower.hits === MAX_HITS;
        event = { type: 'hit', playerId: thrower.id };
      }
    } else if (thrower.isKiller) {
      const target = players.find(
        ({ number, lives }) => number === dart.value && lives > 0,
      );
      if (target) {
        target.lives = Math.max(0, target.lives - dart.multiplier);
        event =
          target.lives === 0
            ? { type: 'die', playerId: target.id }
            : { type: 'attack', playerId: thrower.id };
      }
    }

    if (thrown === DARTS_PER_TURN) {
      thrown = 0;
      for (let step = 1; step <= players.length; step++) {
        const next = (index + step) % players.length;
        if (players[next]!.lives > 0) {
          index = next;
          break;
        }
      }
    }
  }

  return {
    players,
    currentId: isOver() ? null : (players[index]?.id ?? null),
    event,
  };
}

export function killerWinner({ players }: KillerState) {
  const alive = players.filter(({ lives }) => lives > 0);
  if (alive.length === 1) return alive[0]!.id;

  const killers = alive.filter(({ isKiller }) => isKiller);
  const best = Math.max(...killers.map(({ lives }) => lives));
  const leaders = killers.filter(({ lives }) => lives === best);

  return leaders.length === 1 ? leaders[0]!.id : null;
}

export function killerRank(state: KillerState) {
  const winner = killerWinner(state);

  return state.players.map(({ id }) => ({
    player: id,
    score: id === winner ? WINNER_POINTS : 0,
  }));
}
