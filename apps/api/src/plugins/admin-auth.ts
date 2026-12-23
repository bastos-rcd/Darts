import { createHash, timingSafeEqual } from 'node:crypto';

import type { FastifyReply, FastifyRequest } from 'fastify';

import { env } from '@/env';

const COOKIE_NAME = 'darts_admin';
const DURATION_SECONDS = 60 * 60 * 24;
const cookieOptions = {
  path: '/api/admin',
  httpOnly: true,
  sameSite: 'strict',
  secure: env.NODE_ENV === 'production',
} as const;

const hash = (value: string) => createHash('sha256').update(value).digest();

export const isAdminPassword = (password: string) =>
  timingSafeEqual(hash(password), hash(env.ADMIN_PASSWORD));

export function setAdminCookie(reply: FastifyReply) {
  const expiresAt = Date.now() + DURATION_SECONDS * 1000;

  reply.setCookie(COOKIE_NAME, String(expiresAt), {
    ...cookieOptions,
    signed: true,
    maxAge: DURATION_SECONDS,
  });
}

export function clearAdminCookie(reply: FastifyReply) {
  reply.clearCookie(COOKIE_NAME, cookieOptions);
}

export async function requireAdmin(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const cookie = request.unsignCookie(request.cookies[COOKIE_NAME] ?? '');

  if (!cookie.valid || Number(cookie.value) < Date.now()) {
    return reply
      .code(401)
      .send({ message: 'Connexion administrateur requise' });
  }
}
