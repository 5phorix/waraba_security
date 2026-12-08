.PHONY: help docker-build docker-up docker-down docker-logs docker-shell docker-dev docker-clean docker-rebuild docker-health

help:
	@echo "╔════════════════════════════════════════════════════════════╗"
	@echo "║   Waraba Security - Docker Make Commands                  ║"
	@echo "╚════════════════════════════════════════════════════════════╝"
	@echo ""
	@echo "Docker Commands:"
	@echo "  make docker-build      Build Docker images"
	@echo "  make docker-up         Start production container"
	@echo "  make docker-down       Stop all containers"
	@echo "  make docker-logs       Show container logs"
	@echo "  make docker-dev        Start dev container (hot reload)"
	@echo "  make docker-dev-logs   Show dev logs"
	@echo "  make docker-shell      Access container shell"
	@echo "  make docker-rebuild    Rebuild without cache"
	@echo "  make docker-health     Check container health"
	@echo "  make docker-status     Show container status"
	@echo "  make docker-clean      Remove all containers/volumes"
	@echo ""
	@echo "Development Commands:"
	@echo "  make dev-install       Install dependencies"
	@echo "  make dev-lint          Run ESLint"
	@echo "  make dev-build         Build Next.js"
	@echo ""

# Docker Commands
docker-build:
	docker compose build

docker-up:
	docker compose up -d
	@echo "✓ Production container started (http://localhost:3000)"

docker-down:
	docker compose down

docker-logs:
	docker compose logs -f app

docker-dev:
	docker compose --profile dev up -d dev
	@echo "✓ Dev container started with hot reload (http://localhost:3001)"

docker-dev-logs:
	docker compose --profile dev logs -f dev

docker-shell:
	docker compose exec app sh

docker-rebuild:
	docker compose build --no-cache

docker-health:
	@docker compose exec app wget --quiet --tries=1 --spider http://localhost:3000 && \
		echo "✓ Container is healthy" || echo "✗ Container is not healthy"

docker-status:
	docker compose ps

docker-clean:
	@read -p "Are you sure? This will remove all containers and volumes (y/N): " -r; \
	if [ $$REPLY = "y" ]; then \
		docker compose down -v; \
		echo "✓ Cleanup complete"; \
	else \
		echo "Cancelled"; \
	fi

# Development Commands
dev-install:
	npm install

dev-lint:
	npm run lint

dev-build:
	npm run build

dev-start:
	npm run dev
