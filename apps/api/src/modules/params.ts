import { z } from 'zod';

export const sessionParams = z.object({ sessionId: z.uuid() });
export const sessionItemParams = sessionParams.extend({ id: z.uuid() });
