import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';

import { prisma } from '@/db';

export const publicRoutes: FastifyPluginAsyncZod = async (app) => {
  app.get('/sessions', () =>
    prisma.session.findMany({
      where: { active: true },
      select: { id: true, name: true },
      orderBy: { name: 'asc' },
    }),
  );

  app.get('/messages', () =>
    prisma.message.findMany({ orderBy: { id: 'asc' } }),
  );
};
