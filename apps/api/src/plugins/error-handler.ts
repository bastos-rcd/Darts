import type { FastifyError, FastifyInstance } from 'fastify';
import { hasZodFastifySchemaValidationErrors } from 'fastify-type-provider-zod';

import { Prisma } from '@/generated/prisma/client';

const prismaErrors: Record<string, [number, string]> = {
  P2002: [409, 'Cet élément existe déjà'],
  P2025: [404, 'Élément introuvable'],
};

export function registerErrorHandler(app: FastifyInstance) {
  app.setErrorHandler((error: FastifyError, request, reply) => {
    if (hasZodFastifySchemaValidationErrors(error)) {
      return reply.code(400).send({ message: 'Données invalides' });
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      const known = prismaErrors[error.code];
      if (known) return reply.code(known[0]).send({ message: known[1] });
    }

    const status = error.statusCode ?? 500;
    if (status === 429) {
      return reply
        .code(429)
        .send({ message: 'Trop de tentatives, réessayez dans une minute' });
    }
    if (status >= 500) request.log.error(error);

    return reply
      .code(status)
      .send({ message: status >= 500 ? 'Erreur serveur' : error.message });
  });
}
