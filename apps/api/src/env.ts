import { z } from 'zod';

export const env = z
  .object({
    NODE_ENV: z.string().default('development'),
    DATABASE_URL: z.url(),
    ADMIN_PASSWORD: z.string().min(8),
    COOKIE_SECRET: z.string().min(32),
  })
  .parse(process.env);
