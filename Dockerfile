FROM node:24-slim AS base
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/shared/package.json packages/shared/
COPY packages/game-engine/package.json packages/game-engine/

FROM base AS web-build
RUN npm ci -w web -w @darts/shared -w @darts/game-engine
COPY packages packages
COPY apps/web apps/web
RUN npm run build -w web

FROM base AS api
RUN apt-get update && apt-get install -y --no-install-recommends openssl \
  && rm -rf /var/lib/apt/lists/*
RUN npm ci -w api -w @darts/shared -w @darts/game-engine
COPY packages packages
COPY apps/api apps/api
WORKDIR /app/apps/api
RUN DATABASE_URL=postgresql://build@localhost/build npx prisma generate
ENV NODE_ENV=production HOST=0.0.0.0
USER node
CMD ["sh", "-c", "npx prisma migrate deploy && exec npx tsx src/server.ts"]

FROM nginx:1-alpine AS web
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=web-build /app/apps/web/dist /usr/share/nginx/html