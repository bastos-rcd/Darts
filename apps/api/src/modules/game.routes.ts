import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';

import { createGameSchema } from '@darts/shared';

import { prisma } from '@/db';
import { toDbGameType, toGame } from '@/modules/game.mapper';
import { sessionItemParams, sessionParams } from '@/modules/params';

export const gameRoutes: FastifyPluginAsyncZod = async (app) => {
  app.get('/games', { schema: { params: sessionParams } }, async (request) => {
    const games = await prisma.game.findMany({
      where: { sessionId: request.params.sessionId },
      orderBy: { date: 'desc' },
    });
    return games.map(toGame);
  });

  app.get(
    '/games/:id',
    { schema: { params: sessionItemParams } },
    async (request) =>
      toGame(await prisma.game.findUniqueOrThrow({ where: request.params })),
  );

  app.post(
    '/games',
    { schema: { params: sessionParams, body: createGameSchema } },
    async (request, reply) => {
      const { sessionId } = request.params;
      const { id, type, rank } = request.body;

      const existing = await prisma.game.findUnique({
        where: { id, sessionId },
      });
      if (existing) return toGame(existing);

      const count = await prisma.player.count({
        where: { sessionId, id: { in: rank.map((entry) => entry.player) } },
      });
      if (count !== rank.length) {
        return reply
          .code(400)
          .send({ message: 'Joueur inconnu dans cette session' });
      }

      const game = await prisma.game.create({
        data: { id, sessionId, rank, type: toDbGameType[type] },
      });
      return reply.code(201).send(toGame(game));
    },
  );

  app.delete(
    '/games/:id',
    { schema: { params: sessionItemParams } },
    async (request, reply) => {
      await prisma.game.delete({ where: request.params });
      return reply.code(204).send();
    },
  );
};
