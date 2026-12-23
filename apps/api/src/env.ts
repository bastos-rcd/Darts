import { z } from 'zod';

export const env = z
  .object({
    NODE_ENV: z.string().default('development'),
    HOST: z.string().default('localhost'),
    DATABASE_URL: z.url(),
    ADMIN_PASSWORD: z.string().min(8),
    COOKIE_SECRET: z.string().min(32),
  })
  .parse(process.env);
