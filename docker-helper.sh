#!/bin/bash

# Docker helper script for Waraba Security
# Usage: ./docker-helper.sh [command]

set -e

DOCKER_IMAGE="waraba-security"
DOCKER_CONTAINER="waraba-security"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_help() {
    echo -e "${BLUE}Waraba Security - Docker Helper${NC}"
    echo ""
    echo "Usage: ./docker-helper.sh [command]"
    echo ""
    echo "Commands:"
    echo -e "  ${GREEN}build${NC}          Build Docker images"
    echo -e "  ${GREEN}up${NC}             Start production container"
    echo -e "  ${GREEN}down${NC}           Stop all containers"
    echo -e "  ${GREEN}logs${NC}           Show container logs"
    echo -e "  ${GREEN}shell${NC}          Access container shell"
    echo -e "  ${GREEN}rebuild${NC}        Rebuild without cache"
    echo -e "  ${GREEN}dev${NC}            Start development container with hot reload"
    echo -e "  ${GREEN}dev-logs${NC}       Show dev container logs"
    echo -e "  ${GREEN}status${NC}         Show container status"
    echo -e "  ${GREEN}clean${NC}          Remove all containers and volumes"
    echo -e "  ${GREEN}health${NC}         Check container health"
    echo -e "  ${GREEN}help${NC}           Show this help message"
    echo ""
}

build() {
    echo -e "${BLUE}Building Docker images...${NC}"
    docker compose build
    echo -e "${GREEN}✓ Build complete${NC}"
}

up() {
    echo -e "${BLUE}Starting production container...${NC}"
    docker compose up -d
    sleep 2
    echo -e "${GREEN}✓ Container started${NC}"
    echo -e "  Access: ${YELLOW}http://localhost:3000${NC}"
    docker compose ps
}

down() {
    echo -e "${BLUE}Stopping containers...${NC}"
    docker compose down
    echo -e "${GREEN}✓ Containers stopped${NC}"
}

logs() {
    echo -e "${BLUE}Showing logs (Ctrl+C to exit)...${NC}"
    docker compose logs -f app
}

shell() {
    echo -e "${BLUE}Opening shell in container...${NC}"
    docker compose exec app sh
}

rebuild() {
    echo -e "${BLUE}Rebuilding without cache...${NC}"
    docker compose build --no-cache
    echo -e "${GREEN}✓ Rebuild complete${NC}"
}

dev() {
    echo -e "${BLUE}Starting development container...${NC}"
    docker compose --profile dev up -d dev
    sleep 2
    echo -e "${GREEN}✓ Dev container started${NC}"
    echo -e "  Access: ${YELLOW}http://localhost:3001${NC}"
    echo -e "  ${YELLOW}Hot reload enabled${NC}"
    docker compose --profile dev ps
}

dev_logs() {
    echo -e "${BLUE}Showing dev logs (Ctrl+C to exit)...${NC}"
    docker compose --profile dev logs -f dev
}

status() {
    echo -e "${BLUE}Container status:${NC}"
    docker compose ps
}

clean() {
    echo -e "${RED}Removing all containers and volumes...${NC}"
    read -p "Are you sure? (y/N) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        docker compose down -v
        docker rmi -f $DOCKER_IMAGE:latest $DOCKER_IMAGE:dev 2>/dev/null || true
        echo -e "${GREEN}✓ Cleanup complete${NC}"
    else
        echo -e "${YELLOW}Cancelled${NC}"
    fi
}

health() {
    echo -e "${BLUE}Checking container health...${NC}"
    docker compose exec app wget --quiet --tries=1 --spider http://localhost:3000 && \
        echo -e "${GREEN}✓ Container is healthy${NC}" || \
        echo -e "${RED}✗ Container is not healthy${NC}"
}

# Main
case "${1:-help}" in
    build)
        build
        ;;
    up)
        up
        ;;
    down)
        down
        ;;
    logs)
        logs
        ;;
    shell)
        shell
        ;;
    rebuild)
        rebuild
        ;;
    dev)
        dev
        ;;
    dev-logs)
        dev_logs
        ;;
    status)
        status
        ;;
    clean)
        clean
        ;;
    health)
        health
        ;;
    help|--help|-h)
        print_help
        ;;
    *)
        echo -e "${RED}Unknown command: $1${NC}"
        print_help
        exit 1
        ;;
esac
