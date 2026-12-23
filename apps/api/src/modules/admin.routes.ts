import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';

import {
  createSessionSchema,
  loginSchema,
  messageInputSchema,
  updateSessionSchema,
} from '@darts/shared';

import { prisma } from '@/db';
import {
  clearAdminCookie,
  isAdminPassword,
  requireAdmin,
  setAdminCookie,
} from '@/plugins/admin-auth';

const sessionIdParams = z.object({ id: z.uuid() });
const messageIdParams = z.object({ id: z.coerce.number().int().positive() });

const protectedRoutes: FastifyPluginAsyncZod = async (app) => {
  app.addHook('onRequest', requireAdmin);

  app.get('/me', () => ({ admin: true }));

  app.get('/sessions', () =>
    prisma.session.findMany({ orderBy: { name: 'asc' } }),
  );

  app.post(
    '/sessions',
    { schema: { body: createSessionSchema } },
    async (request, reply) => {
      const session = await prisma.session.create({ data: request.body });
      return reply.code(201).send(session);
    },
  );

  app.patch(
    '/sessions/:id',
    { schema: { params: sessionIdParams, body: updateSessionSchema } },
    (request) =>
      prisma.session.update({ where: request.params, data: request.body }),
  );

  app.delete(
    '/sessions/:id',
    { schema: { params: sessionIdParams } },
    async (request, reply) => {
      await prisma.session.delete({ where: request.params });
      return reply.code(204).send();
    },
  );

  app.post(
    '/messages',
    { schema: { body: messageInputSchema } },
    async (request, reply) => {
      const message = await prisma.message.create({ data: request.body });
      return reply.code(201).send(message);
    },
  );

  app.patch(
    '/messages/:id',
    {
      schema: { params: messageIdParams, body: messageInputSchema.partial() },
    },
    (request) =>
      prisma.message.update({ where: request.params, data: request.body }),
  );

  app.delete(
    '/messages/:id',
    { schema: { params: messageIdParams } },
    async (request, reply) => {
      await prisma.message.delete({ where: request.params });
      return reply.code(204).send();
    },
  );
};

export const adminRoutes: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/login',
    {
      schema: { body: loginSchema },
      config: { rateLimit: { max: 5, timeWindow: '1 minute' } },
    },
    async (request, reply) => {
      if (!isAdminPassword(request.body.password)) {
        return reply.code(401).send({ message: 'Mot de passe incorrect' });
      }
      setAdminCookie(reply);
      return reply.code(204).send();
    },
  );

  app.post('/logout', async (_request, reply) => {
    clearAdminCookie(reply);
    return reply.code(204).send();
  });

  await app.register(protectedRoutes);
};
