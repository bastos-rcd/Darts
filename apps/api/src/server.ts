import Fastify from 'fastify';

import { prisma } from '@/db';

const app = Fastify({ logger: true });

await app.listen({ port: 3000 });
