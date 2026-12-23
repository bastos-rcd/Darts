import { z } from 'zod';

export const playerSchema = z.object({
  id: z.uuid(),
  pseudo: z.string().trim().min(2).max(20),
});

export type Player = z.infer<typeof playerSchema>;
