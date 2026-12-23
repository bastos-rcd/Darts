import { z } from 'zod';

const nameSchema = z.string().trim().min(2).max(100);

export const sessionSchema = z.object({
  id: z.uuid(),
  name: nameSchema,
  active: z.boolean(),
});

export const playerSchema = z.object({
  id: z.uuid(),
  name: nameSchema,
  sessionId: z.uuid(),
});

export const rankSchema = z.array(
  z.object({ player: z.uuid(), score: z.number().int() }),
);

export type Session = z.infer<typeof sessionSchema>;
export type Player = z.infer<typeof playerSchema>;
export type Rank = z.infer<typeof rankSchema>;
