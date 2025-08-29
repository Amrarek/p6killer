# Base stage
FROM node:20-alpine as base
WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy root package files
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml turbo.json ./

# Copy packages
COPY packages ./packages

# Copy web package files
COPY apps/web/package.json ./apps/web/

# Development stage
FROM base as dev
# Install all dependencies including devDependencies
RUN pnpm install --frozen-lockfile

# Copy web source
COPY apps/web ./apps/web

# Expose port
EXPOSE 5173

# Start development server with host binding for Docker
CMD ["pnpm", "--filter", "web", "dev", "--host", "0.0.0.0"]

# Build stage
FROM base as build
# Install all dependencies
RUN pnpm install --frozen-lockfile

# Copy web source
COPY apps/web ./apps/web

# Build the application
RUN pnpm --filter web build

# Production stage - using nginx to serve static files
FROM nginx:alpine as prod

# Copy built application from build stage
COPY --from=build /app/apps/web/dist /usr/share/nginx/html

# Copy nginx configuration
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]