import { throwLabel, throwScore, type Throw } from './darts';

const DARTS_PER_TURN = 3;
const POINTS = [5, 3, 1];

export interface X01Player {
  id: string;
  remaining: number;
  dartCount: number;
  turn: string[];
  finished: boolean;
}

export interface X01Event {
  type: 'low' | 'high' | 'turn' | 'bust' | 'finish';
  playerId: string;
  score?: number;
}

export interface X01State {
  players: X01Player[];
  finishOrder: string[];
  currentId: string | null;
  dartsLeft: number;
  event: X01Event | null;
}

export function playX01(
  startScore: number,
  playerIds: string[],
  throws: Throw[],
): X01State {
  const players: X01Player[] = playerIds.map((id) => ({
    id,
    remaining: startScore,
    dartCount: 0,
    turn: [],
    finished: false,
  }));
  const finishOrder: string[] = [];
  let index = 0;
  let thrown = 0;
  let turnStart = startScore;
  let event: X01Event | null = null;

  const addDart = (player: X01Player, label: string) => {
    player.turn.push(label);
    player.dartCount += 1;
    thrown += 1;
  };

  for (const dart of throws) {
    const player = players[index];
    if (!player || player.finished) break;

    if (thrown === 0) {
      player.turn = [];
      turnStart = player.remaining;
    }

    const score = throwScore(dart);
    const left = player.remaining - score;
    const playerId = player.id;
    event = null;

    if (left < 0) {
      addDart(player, 'BUST');
      while (thrown < DARTS_PER_TURN) addDart(player, '0');
      player.remaining = turnStart;
      event = { type: 'bust', playerId };
    } else {
      addDart(player, throwLabel(dart));
      player.remaining = left;

      if (left === 0) {
        player.finished = true;
        finishOrder.push(playerId);
        event = { type: 'finish', playerId, score };
      } else if (thrown === DARTS_PER_TURN) {
        const total = turnStart - left;
        const type = total <= 20 ? 'low' : total >= 60 ? 'high' : 'turn';
        event = { type, playerId, score: total };
      }
    }

    if (player.finished || thrown === DARTS_PER_TURN) {
      thrown = 0;
      for (let step = 1; step <= players.length; step++) {
        const next = (index + step) % players.length;
        if (!players[next]?.finished) {
          index = next;
          break;
        }
      }
    }
  }

  const current = players[index];

  return {
    players,
    finishOrder,
    currentId: current && !current.finished ? current.id : null,
    dartsLeft: DARTS_PER_TURN - thrown,
    event,
  };
}

export function x01Rank({ players, finishOrder }: X01State) {
  const dartCount = (id: string) =>
    players.find((player) => player.id === id)?.dartCount ?? 0;
  const counts = finishOrder.map(dartCount).sort((a, b) => a - b);

  return players.map(({ id, finished, dartCount }) => ({
    player: id,
    score: finished ? (POINTS[counts.indexOf(dartCount)] ?? 0) : 0,
  }));
}
