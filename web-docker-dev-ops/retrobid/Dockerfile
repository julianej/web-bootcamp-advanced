
# ==========================================
# Stage 1: Build
# ==========================================
FROM node:26-slim AS build

WORKDIR /app

# Install all dependencies (including dev dependencies)
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# Build NestJS application
RUN npm run build


# ==========================================
# Stage 2: Production
# ==========================================
FROM node:26-slim AS production

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev && npm cache clean --force

# Copy compiled application from build stage
COPY --from=build --chown=node:node /app/dist ./dist

# Run without root privileges
USER node

# Start NestJS application
EXPOSE 4000

CMD ["node", "dist/main.js"]
