# Hotel Demo – administrační systém

Demo aplikace pro správu hotelu, která naplní systém vzorovými daty. Slouží jako
administrace (recepce/management) k hotelovému TV systému – spravuje pokoje, hosty,
TV zařízení, služby, jídelní lístek, rezervace a obecné nastavení. TV zařízení se
podle svého **autorizačního tokenu** dotazuje na data hosta (účet, objednávky…).

> Grafika hostovského TV rozhraní (carousel, focus navigace) je ve složce
> [`grafika/`](grafika/) – tato aplikace je administrační protějšek.

## Stack

| Vrstva      | Technologie                                  |
|-------------|----------------------------------------------|
| Backend     | Laravel 13 (PHP 8.3)                          |
| Admin UI    | Inertia.js + **React** + Vite + Tailwind (Breeze) |
| Databáze    | PostgreSQL 13                                 |
| Běh         | Docker (php-fpm, nginx, postgres, node)       |

Verze PHP/Postgres odpovídají testovacímu serveru kvůli kompatibilitě nasazení.

## Rychlý start

```bash
# 1) konfigurace
cp .env.example .env        # výchozí hodnoty fungují s Dockerem rovnou
#    (volitelně uprav UID/GID, porty, hesla)

# 2) build a běh
make build                  # sestaví PHP image (php-fpm + pdo_pgsql, gd, intl…)
make up                     # nastartuje app + nginx + db

# 3) klíč aplikace, závislosti a frontend
docker compose exec app composer install
docker compose exec app php artisan key:generate
make assets                 # npm install + vite build

# 4) databáze + demo data (vč. vygenerovaných FHD obrázků)
make fresh                  # migrate:fresh --seed
```

Aplikace běží na **http://localhost:8080**.

### Přihlášení do administrace

```
e-mail: admin@hotel-demo.cz
heslo:  password
```

### Vývoj s HMR (volitelné)

Místo `make up` použij `make dev` – nastartuje navíc Vite dev server (profil `dev`)
s hot-reloadem na portu 5173.

## Co demo obsahuje (vzorová data)

- **Grandhotel Bohemia** – kompletní nastavení hotelu vč. loga
- 10 **pokojů** s FHD pozadím (1920×1080)
- 11 **TV zařízení** s autorizačními tokeny (přiřazená i skladová)
- 8 **hostů** s přístupem k účtu (PIN + heslo), pobyty, poznámky
- 6 **kategorií služeb** + 17 **služeb** (náhled + FHD pozadí, ceny, trvání)
- 16 **rezervací služeb** v různých stavech
- 6 **kategorií jídelníčku** + 17 **položek** (ceny, alergeny, dietní příznaky, foto)
- 10 **objednávek** s položkami (jídlo i služby)
- 5 rotujících **pozadí aplikace** (FHD)

Všechny obrázky jsou generované placeholdery (gradient + popisek) přes GD –
demo je tak kompletní bez čekání na reálné fotky. Reálné soubory stačí nahrát
v administraci místo placeholderů.

## Správa (admin)

| Sekce               | Cesta                          |
|---------------------|--------------------------------|
| Přehled             | `/admin`                       |
| Hosté + objednávky  | `/admin/guests`, `/admin/orders` |
| Rezervace služeb    | `/admin/service-reservations`  |
| Pokoje              | `/admin/rooms`                 |
| TV zařízení         | `/admin/tv-devices`            |
| Kategorie služeb    | `/admin/service-categories`    |
| Služby              | `/admin/services`              |
| Kategorie jídelníčku| `/admin/menu-categories`       |
| Jídelní lístek      | `/admin/menu-items`            |
| Pozadí aplikace     | `/admin/backgrounds`           |
| Nastavení hotelu    | `/admin/settings`              |

## Datový model

`HotelSetting`, `Background`, `Room`, `TvDevice`, `Guest`,
`ServiceCategory` → `Service` → `ServiceReservation`,
`MenuCategory` → `MenuItem`, `Order` → `OrderItem` (polymorfně menu/služba).

Migrace: [`database/migrations`](database/migrations) ·
Modely: [`app/Models`](app/Models) ·
Seeder: [`database/seeders/DatabaseSeeder.php`](database/seeders/DatabaseSeeder.php) ·
Generátor obrázků: [`app/Support/PlaceholderImage.php`](app/Support/PlaceholderImage.php)

## Užitečné příkazy

```bash
make help     # přehled zkratek
make fresh    # reset DB + demo data
make shell    # bash do app kontejneru
make down     # zastavit vše
```
