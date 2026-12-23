import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';

import { rankSchema, type Ranking } from '@darts/shared';

import { prisma } from '@/db';
import { sessionParams } from '@/modules/params';

const ratio = (entry: Ranking) =>
  entry.played === 0 ? 0 : entry.score / entry.played;

export const rankingRoutes: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/ranking',
    { schema: { params: sessionParams } },
    async (request) => {
      const { sessionId } = request.params;

      const games = await prisma.game.findMany({
        where: { sessionId },
        select: { rank: true },
      });
      if (games.length === 0) return [];

      const players = await prisma.player.findMany({
        where: { sessionId },
        orderBy: { name: 'asc' },
      });
      const ranking = new Map<string, Ranking>(
        players.map((player) => [
          player.id,
          { player, score: 0, podium: 0, played: 0 },
        ]),
      );

      for (const game of games) {
        for (const { player, score } of rankSchema.parse(game.rank)) {
          const entry = ranking.get(player);
          if (!entry) continue;

          entry.score += score;
          entry.played += 1;
          if (score > 0) entry.podium += 1;
        }
      }

      return [...ranking.values()].sort(
        (a, b) =>
          Number(a.played === 0) - Number(b.played === 0) ||
          ratio(b) - ratio(a) ||
          a.played - b.played,
      );
    },
  );
};
