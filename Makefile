# Load project environment variables
ifneq (,$(wildcard .env))
include .env
export
endif

# Development configuration
COMPOSE := docker compose --file compose.dev.yaml
SERVICE_NAME := frontend

# Default target
.DEFAULT_GOAL := help

# Phony targets
.PHONY: help prepare build up dev up-build down restart logs shell shell-image clean cv promote-prod

help: ## Show this help menu
	@echo "Usage: make [target]"
	@echo ""
	@echo "Targets:"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)

prepare: ## Create external Docker resources required for development
	@docker network inspect "$(CADDY_NETWORK)" >/dev/null 2>&1 || docker network create "$(CADDY_NETWORK)"

build: ## Build the development image
	$(COMPOSE) build frontend

up: prepare ## Start the containers
	$(COMPOSE) up --detach

dev: up ## Alias to start the local development environment

up-build: prepare ## Build the image and start the containers
	$(COMPOSE) up --build --detach

down: ## Stop the containers
	$(COMPOSE) down

restart: down up ## Restart the containers

logs: ## Follow container logs
	$(COMPOSE) logs $(SERVICE_NAME) --follow

shell: ## Open a shell in the running application container
	$(COMPOSE) exec $(SERVICE_NAME) sh

shell-image: ## Open a shell inside the built service image
	docker run --rm -it --entrypoint sh $(PROJECT_NAME)-$(SERVICE_NAME):latest

clean: ## Remove development containers, networks, and disposable volumes
	$(COMPOSE) down --volumes --remove-orphans

cv: ## Build the CV and copy it into the site
	cd curriculum && latexmk -pdf -interaction=nonstopmode resume.tex
	cp curriculum/resume.pdf frontend/public/00_Andrea_Cossio_CV.pdf

promote-prod: ## Promote the latest published main image to production
	gh workflow run promote-production.yml --ref main
