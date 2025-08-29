# Base stage
FROM node:20-alpine as base
WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy root package files
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml turbo.json ./

# Copy packages
COPY packages ./packages

# Copy api package files
COPY apps/api/package.json ./apps/api/

# Development stage
FROM base as dev
# Install all dependencies including devDependencies
RUN pnpm install --frozen-lockfile

# Copy api source
COPY apps/api ./apps/api

# Expose port
EXPOSE 3000

# Install curl for healthcheck
RUN apk add --no-cache curl

# Start development server
CMD ["pnpm", "--filter", "api", "dev"]

# Build stage
FROM base as build
# Install all dependencies
RUN pnpm install --frozen-lockfile

# Copy api source
COPY apps/api ./apps/api

# Build the application
RUN pnpm --filter api build

# Production stage
FROM node:20-alpine as prod
WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy root package files
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml turbo.json ./

# Copy packages
COPY packages ./packages

# Copy api package.json
COPY apps/api/package.json ./apps/api/

# Install production dependencies only
RUN pnpm install --frozen-lockfile --prod

# Copy built application from build stage
COPY --from=build /app/apps/api/dist ./apps/api/dist

# Install curl for healthcheck
RUN apk add --no-cache curl

# Expose port
EXPOSE 3000

# Start production server
CMD ["pnpm", "--filter", "api", "start"]