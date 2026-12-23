import Fastify from 'fastify';
import {
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod';
import cookie from '@fastify/cookie';
import rateLimit from '@fastify/rate-limit';

import { env } from '@/env';
import { adminRoutes } from '@/modules/admin.routes';
import { publicRoutes } from '@/modules/public.routes';
import { sessionRoutes } from '@/modules/session.routes';
import { registerErrorHandler } from '@/plugins/error-handler';

export async function buildApp() {
  const app = Fastify({ logger: true });

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);
  registerErrorHandler(app);

  await app.register(cookie, { secret: env.COOKIE_SECRET });
  await app.register(rateLimit, {
    global: false,
    keyGenerator: (request) =>
      String(request.headers['cf-connecting-ip'] ?? request.ip),
  });

  await app.register(publicRoutes, { prefix: '/api' });
  await app.register(sessionRoutes, { prefix: '/api/sessions/:sessionId' });
  await app.register(adminRoutes, { prefix: '/api/admin' });

  return app;
}
