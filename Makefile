.PHONY: dev down clean logs help

# Default target
help:
	@echo "P6Killer Development Commands:"
	@echo "  make dev     - Start all development services"
	@echo "  make down    - Stop all services"
	@echo "  make clean   - Stop services and remove volumes"
	@echo "  make logs    - Follow logs for all services"

# Start development environment
dev:
	@echo "🚀 Starting P6Killer development environment..."
	@docker compose up --build -d
	@echo "⏳ Waiting for services to be healthy..."
	@docker compose exec -T postgres pg_isready -U p6killer -d p6killer || (echo "❌ Database not ready" && exit 1)
	@echo "🗄️  Database is ready!"
	@echo "⏳ Waiting for API to be healthy..."
	@timeout=60; while [ $$timeout -gt 0 ]; do \
		if curl -f http://localhost:3000/health >/dev/null 2>&1; then \
			echo "✅ API is ready!"; \
			break; \
		fi; \
		echo "Waiting for API... ($$timeout seconds left)"; \
		sleep 2; \
		timeout=$$((timeout-2)); \
	done; \
	if [ $$timeout -le 0 ]; then \
		echo "❌ API failed to start within 60 seconds"; \
		exit 1; \
	fi
	@echo ""
	@echo "🎉 P6Killer development environment is ready!"
	@echo ""
	@echo "📍 Service URLs:"
	@echo "   🌐 Web App:    http://localhost:5173"
	@echo "   🔧 API:        http://localhost:3000"
	@echo "   🗄️  Database:   localhost:5432 (p6killer/p6killer_dev)"
	@echo "   🛠️  pgAdmin:    http://localhost:8080 (admin@p6killer.com/admin)"
	@echo ""
	@echo "🔍 Useful commands:"
	@echo "   make logs    - View all service logs"
	@echo "   make down    - Stop all services"
	@echo "   make clean   - Clean up everything"

# Stop all services
down:
	@echo "🛑 Stopping P6Killer development environment..."
	@docker compose down

# Stop services and clean up volumes
clean:
	@echo "🧹 Cleaning up P6Killer development environment..."
	@docker compose down -v
	@docker system prune -f

# Follow logs for all services
logs:
	@docker compose logs -f