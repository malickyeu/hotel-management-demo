# Hotel Demo – pohodlné zkratky pro Docker

.PHONY: help build up down dev seed fresh migrate assets shell logs ps

help:
	@echo "make build   – sestaví PHP image"
	@echo "make up      – nastartuje app + nginx + db (servíruje hotový build)"
	@echo "make dev     – nastartuje navíc Vite dev server (HMR) – profil dev"
	@echo "make assets  – sestaví frontend (npm install + build)"
	@echo "make fresh   – migrate:fresh --seed (vyčistí DB a naplní demo data)"
	@echo "make seed    – naplní demo data"
	@echo "make shell   – bash do app kontejneru"
	@echo "make down    – zastaví vše"

build:
	docker compose build app

up:
	docker compose up -d app nginx db

dev:
	docker compose --profile dev up -d

assets:
	docker compose run --rm --no-deps --entrypoint sh node -c "npm install && npm run build"

migrate:
	docker compose exec app php artisan migrate

fresh:
	docker compose exec app php artisan migrate:fresh --seed

seed:
	docker compose exec app php artisan db:seed

shell:
	docker compose exec app bash

logs:
	docker compose logs -f

ps:
	docker compose ps

down:
	docker compose down
