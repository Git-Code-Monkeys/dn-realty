# Production image for a VPS. Built by scripts/deploy.sh, because the build reads page content
# from Postgres and so needs the database running first.
FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat && corepack enable pnpm
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml .npmrc ./
RUN pnpm install --frozen-lockfile

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1 BUILD_STANDALONE=true
# .env is mounted for this step only. Next.js copies it into the standalone output, so it is
# deleted again to keep secrets out of the image.
# Applies any new migrations, then builds.
RUN --mount=type=secret,id=env,target=/app/.env \
    sh -c 'set -a && . ./.env && set +a && export DATABASE_URI="$BUILD_DATABASE_URI" && pnpm build:prod && rm -f .next/standalone/.env'

FROM base AS runner
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
RUN mkdir -p public/media && chown nextjs:nodejs public/media
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
