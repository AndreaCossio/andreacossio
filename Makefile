# Load project environment variables
ifneq (,$(wildcard .env))
    include .env
    export
endif

# Configuration Variables
SERVICE_NAME    = frontend
CONTAINER_NAME  = $(PROJECT_NAME)-$(SERVICE_NAME)
REGISTRY_IMAGE  = $(REGISTRY)/$(PROJECT_NAME)-$(SERVICE_NAME)

# Compose File Definitions
COMPOSE_DEV     = docker-compose.yml
COMPOSE_PROD    = docker-compose.prod.yml

.PHONY: help dev build-dev push-dev build-prod push-prod prod up up-build down restart logs shell clean

.DEFAULT_GOAL := help

help: ## Show this help menu
	@echo "Usage: make [target]"
	@echo ""
	@echo "Targets:"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)

# --- Development Workflow ---
dev: up ## Alias to start the local dev environment

up: ## Start dev environment (will use cached image if available)
	docker compose -f $(COMPOSE_DEV) up -d

up-build: ## Force rebuild local dev image
	docker compose -f $(COMPOSE_DEV) up -d --build

build-dev: ## Build the development image explicitly
	docker build --target development -t $(REGISTRY_IMAGE):dev .

push-dev: build-dev ## Build and push the dev image to the registry
	docker push $(REGISTRY_IMAGE):dev

# --- Production Workflow ---
build-prod: ## Build the production image
	docker build --target production -t $(REGISTRY_IMAGE):latest .

push-prod: build-prod ## Build and push latest production image to registry
	docker push $(REGISTRY_IMAGE):latest

prod: push-prod ## Alias to build and push production

# --- Utilities ---
down: ## Stop the dev environment
	docker compose -f $(COMPOSE_DEV) down

restart: down up ## Restart the dev environment

logs: ## Tail live logs from the dev frontend container
	docker compose -f $(COMPOSE_DEV) logs -f $(SERVICE_NAME)

shell: ## Drop into the dev container shell
	docker exec -it $(CONTAINER_NAME) sh

clean: ## Stop containers, remove orphaned volumes and networks
	docker compose -f $(COMPOSE_DEV) down -v --remove-orphans