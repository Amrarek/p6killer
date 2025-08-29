# P6Killer Monorepo

[![CI](https://github.com/USERNAME/REPO_NAME/actions/workflows/ci.yml/badge.svg)](https://github.com/USERNAME/REPO_NAME/actions/workflows/ci.yml)

A modern construction-focused Critical Path Method (CPM) scheduling software built with TypeScript, React, and Node.js.

## Project Structure

```
packages/
├── shared/          # Shared TypeScript types and Zod schemas
└── engine/          # Pure TypeScript CPM calculation engine
apps/
├── api/            # Node.js + Express REST API server
├── web/            # React + Vite frontend application
└── e2e/            # Playwright end-to-end tests
```

## Prerequisites

### Local Development
- Node.js 18+
- pnpm 8+

### Docker Development (Recommended)
- Docker 20+
- Docker Compose v2+

## Quick Start

### Docker Development (Recommended)

```bash
# Start entire development environment with Docker
make dev

# This will:
# - Build and start all services (postgres, api, web, pgadmin)
# - Wait for health checks to pass
# - Display service URLs when ready

# Other Docker commands
make down    # Stop all services
make clean   # Stop services and remove volumes
make logs    # View logs from all services
```

**Service URLs after `make dev`:**
- 🌐 **Web App**: http://localhost:5173
- 🔧 **API**: http://localhost:3000 (health check: http://localhost:3000/health)
- 🗄️ **PostgreSQL**: localhost:5432 (username: `p6killer`, password: `p6killer_dev`, database: `p6killer`)
- 🛠️ **pgAdmin**: http://localhost:8080 (email: `admin@p6killer.com`, password: `admin`)

### Local Development (Without Docker)

```bash
# Install dependencies
pnpm install

# Start development servers (API on :3001, Web on :5173)
pnpm dev

# Run all tests
pnpm test

# Run linting and type checking
pnpm lint
pnpm typecheck

# Build all packages
pnpm build
```

## Available Commands

### Root Commands (using Turbo)

- `pnpm dev` - Start all development servers concurrently
- `pnpm build` - Build all packages and applications
- `pnpm lint` - Run ESLint across all packages
- `pnpm typecheck` - Run TypeScript type checking
- `pnpm test` - Run all tests (unit and integration)
- `pnpm clean` - Clean all build outputs
- `pnpm format` - Format code with Prettier

### Individual Package Commands

#### packages/shared
```bash
cd packages/shared
pnpm build        # Compile TypeScript
pnpm typecheck    # Type checking only
pnpm lint         # ESLint
```

#### packages/engine
```bash
cd packages/engine
pnpm build        # Compile TypeScript
pnpm test         # Run Vitest unit tests
pnpm test:run     # Run tests once (no watch)
pnpm typecheck    # Type checking only
pnpm lint         # ESLint
```

#### apps/api
```bash
cd apps/api
pnpm dev          # Start Express server with hot reload
pnpm build        # Compile TypeScript
pnpm start        # Start production server
pnpm test         # Run Supertest integration tests
pnpm test:run     # Run tests once (no watch)
pnpm typecheck    # Type checking only
pnpm lint         # ESLint
```

#### apps/web
```bash
cd apps/web
pnpm dev          # Start Vite dev server on port 5173
pnpm build        # Build for production
pnpm preview      # Preview production build
pnpm typecheck    # Type checking only
pnpm lint         # ESLint
```

#### apps/e2e
```bash
cd apps/e2e
pnpm test         # Run Playwright tests (headless)
pnpm test:ui      # Run with Playwright UI
pnpm test:headed  # Run tests with browser UI visible
pnpm dev          # Start API + Web + run E2E tests
pnpm typecheck    # Type checking only
pnpm lint         # ESLint
```

## Development Workflow

### Docker Workflow (Recommended)

1. **Start development**: `make dev` starts all services with health checks
2. **Access applications**:
   - Web UI: http://localhost:5173
   - API Server: http://localhost:3000
   - API Health: http://localhost:3000/health
   - Database: localhost:5432
   - pgAdmin: http://localhost:8080
3. **Development**: Code changes are automatically reloaded via volume mounts
4. **View logs**: `make logs` to see output from all services
5. **Clean up**: `make down` or `make clean` when done

### Local Workflow (Without Docker)

1. **Start development**: `pnpm dev` runs all services
2. **Access applications**:
   - Web UI: http://localhost:5173
   - API Server: http://localhost:3001
   - API Health: http://localhost:3001/health
3. **Run tests**: `pnpm test` for all tests, or use individual package commands
4. **Build for production**: `pnpm build`

## Docker Architecture

The Docker setup provides:

- **PostgreSQL 16**: Primary database with persistent volume
- **API Service**: Node.js/Express server with hot reload
- **Web Service**: React/Vite development server with hot reload  
- **pgAdmin**: Database administration interface
- **Health checks**: Automatic service dependency management
- **Volume mounts**: Live code reloading during development
- **Multi-stage builds**: Optimized for both development and production

## Testing Strategy

- **Unit Tests**: Vitest for packages/engine with sample CPM calculations
- **API Tests**: Supertest for apps/api integration testing  
- **E2E Tests**: Playwright for full user workflow testing
- **Type Safety**: TypeScript strict mode with comprehensive type checking

### CI/CD and Test Artifacts

The project uses GitHub Actions for continuous integration. All pull requests and pushes to main trigger automated testing.

**Viewing Test Artifacts:**
- Playwright test reports are automatically uploaded as artifacts when tests run
- To view artifacts: Go to the Actions tab → Select a workflow run → Download the "playwright-report" artifact
- Artifacts are retained for 30 days and include detailed test results, screenshots, and videos of failed tests

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript
- **Backend**: Node.js, Express, TypeScript
- **Testing**: Vitest (unit), Supertest (API), Playwright (E2E)
- **Build System**: Turborepo with pnpm workspaces
- **Code Quality**: ESLint, Prettier, TypeScript strict mode
- **Schemas**: Zod for runtime type validation

## Architecture Decisions

- Monorepo structure for better code sharing and type safety
- Shared package contains Zod schemas for consistent validation
- Engine package provides pure functions for CPM calculations  
- API serves as thin layer over engine with Express REST endpoints
- Web app focuses on user interface with type-safe API integration
- E2E tests ensure full system integration and user workflows