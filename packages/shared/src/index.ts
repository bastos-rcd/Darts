import { z } from 'zod';

export const GAME_TYPES = ['201', '301', '501', 'killer'] as const;
export const MESSAGE_TYPES = ['X01', 'KILLER'] as const;
export const MESSAGE_EVENTS = [
  'low',
  'high',
  'turn',
  'bust',
  'finish',
  'hit',
  'attack',
  'die',
] as const;
export const MESSAGE_EVENTS_BY_TYPE = {
  X01: ['low', 'high', 'turn', 'bust', 'finish'],
  KILLER: ['hit', 'attack', 'die'],
} as const satisfies Record<
  (typeof MESSAGE_TYPES)[number],
  readonly (typeof MESSAGE_EVENTS)[number][]
>;

const nameSchema = z.string().trim().min(2).max(100);

export const sessionSchema = z.object({
  id: z.uuid(),
  name: nameSchema,
  active: z.boolean(),
});
export const createSessionSchema = sessionSchema.pick({ name: true });
export const updateSessionSchema = sessionSchema
  .pick({ name: true, active: true })
  .partial();

export const playerSchema = z.object({
  id: z.uuid(),
  name: nameSchema,
  sessionId: z.uuid(),
});
export const playerInputSchema = playerSchema.pick({ name: true });

export const rankSchema = z
  .array(z.object({ player: z.uuid(), score: z.number().int().min(0) }))
  .min(1)
  .refine(
    (rank) => new Set(rank.map((entry) => entry.player)).size === rank.length,
    'Un joueur apparaît plusieurs fois',
  );

export const createGameSchema = z.object({
  id: z.uuid(),
  type: z.enum(GAME_TYPES),
  rank: rankSchema,
});

export const messageInputSchema = z.object({
  type: z.enum(MESSAGE_TYPES),
  event: z.enum(MESSAGE_EVENTS),
  text: z.string().trim().min(1).max(255),
});

export const loginSchema = z.object({ password: z.string().min(1).max(200) });

export type Session = z.infer<typeof sessionSchema>;
export type Player = z.infer<typeof playerSchema>;
export type Rank = z.infer<typeof rankSchema>;
export type GameType = (typeof GAME_TYPES)[number];
export type CreateGame = z.infer<typeof createGameSchema>;
export type MessageInput = z.infer<typeof messageInputSchema>;
export type MessageType = (typeof MESSAGE_TYPES)[number];
export type MessageEvent = (typeof MESSAGE_EVENTS)[number];
export type Message = MessageInput & { id: number };

export interface Ranking {
  player: Player;
  score: number;
  podium: number;
  played: number;
}
