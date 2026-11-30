FROM node:22.23.4-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY astro.config.mjs tsconfig.json ./
COPY src ./src
COPY public ./public

# Allow Wasm SIMD codegen on older x86 CPUs that support SSSE3 but not SSE4.1.
RUN node --wasm-simd-ssse3-codegen node_modules/astro/bin/astro.mjs build

FROM caddy:2-alpine

COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv

EXPOSE 80 443
