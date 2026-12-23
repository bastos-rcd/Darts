import Fastify from 'fastify';

import { prisma } from '@/db';

const app = Fastify({ logger: true });

app.get('/api/players', () =>
  prisma.player.findMany({ orderBy: { pseudo: 'asc' } }),
);

await app.listen({ port: 3000 });
