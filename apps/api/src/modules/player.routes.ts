import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';

import { playerInputSchema } from '@darts/shared';

import { prisma } from '@/db';
import { sessionItemParams, sessionParams } from '@/modules/params';

export const playerRoutes: FastifyPluginAsyncZod = async (app) => {
  app.get('/players', { schema: { params: sessionParams } }, (request) =>
    prisma.player.findMany({
      where: { sessionId: request.params.sessionId },
      orderBy: { name: 'asc' },
    }),
  );

  app.post(
    '/players',
    { schema: { params: sessionParams, body: playerInputSchema } },
    async (request, reply) => {
      const player = await prisma.player.create({
        data: { ...request.body, sessionId: request.params.sessionId },
      });
      return reply.code(201).send(player);
    },
  );

  app.patch(
    '/players/:id',
    { schema: { params: sessionItemParams, body: playerInputSchema } },
    (request) =>
      prisma.player.update({
        where: request.params,
        data: request.body,
      }),
  );

  app.delete(
    '/players/:id',
    { schema: { params: sessionItemParams } },
    async (request, reply) => {
      await prisma.player.delete({ where: request.params });
      return reply.code(204).send();
    },
  );
};
