import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';

import { prisma } from '@/db';
import { gameRoutes } from '@/modules/game.routes';
import { playerRoutes } from '@/modules/player.routes';
import { rankingRoutes } from '@/modules/ranking.routes';

export const sessionRoutes: FastifyPluginAsyncZod = async (app) => {
  app.addHook('preHandler', async (request, reply) => {
    const { sessionId } = request.params as { sessionId: string };
    const session = await prisma.session.findUnique({
      where: { id: sessionId },
    });

    if (!session) {
      return reply.code(404).send({ message: 'Session introuvable' });
    }
    if (!session.active) {
      return reply.code(403).send({ message: 'Session inactive' });
    }
  });

  await app.register(playerRoutes);
  await app.register(gameRoutes);
  await app.register(rankingRoutes);
};
