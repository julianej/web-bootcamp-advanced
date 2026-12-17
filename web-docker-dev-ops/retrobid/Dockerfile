
# Stage 1: Build the NestJS application
FROM node:26-slim AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build


# Stage 2: Install production dependencies
FROM node:26-slim AS production-deps

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./

RUN npm ci --omit=dev


# Stage 3: Production runtime
FROM node:26-slim AS runtime

WORKDIR /app

ENV NODE_ENV=production

COPY --from=production-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package*.json ./

EXPOSE 4000

CMD ["node", "dist/main"]
