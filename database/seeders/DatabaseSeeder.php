<?php

namespace Database\Seeders;

use App\Models\Background;
use App\Models\Guest;
use App\Models\HotelSetting;
use App\Models\MenuCategory;
use App\Models\MenuItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Room;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Models\ServiceReservation;
use App\Models\TvDevice;
use App\Models\User;
use App\Support\PlaceholderImage;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->command->info('Seeduji demo data hotelu…');

        $this->seedAdminUser();
        $this->seedHotelSetting();
        $this->seedBackgrounds();
        $rooms = $this->seedRooms();
        $this->seedTvDevices($rooms);
        $guests = $this->seedGuests($rooms);
        $services = $this->seedServices();
        $this->seedServiceReservations($guests, $services);
        $menuItems = $this->seedMenu();
        $this->seedOrders($guests, $menuItems, $services);

        $this->command->info('Hotovo. Přihlášení do adminu: admin@hotel-demo.cz / password');
    }

    private function seedAdminUser(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@hotel-demo.cz'],
            ['name' => 'Správce hotelu', 'password' => 'password'],
        );
    }

    private function seedHotelSetting(): void
    {
        $logo = PlaceholderImage::generate('hotel/logo.jpg', 'GB', 'Grandhotel Bohemia', 512, 512, 8);

        HotelSetting::updateOrCreate(['id' => 1], [
            'name' => 'Grandhotel Bohemia',
            'tagline' => 'Luxus a klid v srdci Krkonoš',
            'description' => 'Grandhotel Bohemia je rodinný čtyřhvězdičkový hotel nabízející '
                .'prvotřídní wellness, vyhlášenou restauraci a osobní přístup. Užijte si pobyt '
                .'s výhledem na hory, relaxaci ve spa a gastronomii z lokálních surovin.',
            'address' => 'Horská 128',
            'city' => 'Špindlerův Mlýn',
            'postal_code' => '543 51',
            'country' => 'Česká republika',
            'phone' => '+420 499 123 456',
            'email' => 'recepce@grandhotel-bohemia.cz',
            'website' => 'https://www.grandhotel-bohemia.cz',
            'checkin_time' => '14:00',
            'checkout_time' => '10:00',
            'logo_path' => $logo,
            'primary_color' => '#0ea5e9',
            'latitude' => 50.7256,
            'longitude' => 15.6089,
            'wifi_name' => 'Bohemia-Guest',
            'wifi_password' => 'vitejte2026',
        ]);
    }

    private function seedBackgrounds(): void
    {
        $items = [
            'Zimní panorama Krkonoš',
            'Wellness bazén za soumraku',
            'Restaurace s výhledem',
            'Hotelová lobby',
            'Letní zahrada hotelu',
        ];

        foreach ($items as $i => $title) {
            $path = PlaceholderImage::generate(
                'backgrounds/bg-'.($i + 1).'.jpg',
                $title,
                'Grandhotel Bohemia',
                1920,
                1080,
                $i + 2,
            );

            Background::create([
                'title' => $title,
                'image_path' => $path,
                'is_active' => true,
                'sort_order' => $i,
            ]);
        }
    }

    /** @return array<int, Room> */
    private function seedRooms(): array
    {
        $defs = [
            ['101', 'Standard s výhledem do zahrady', 'standard', 1, 2, 2490],
            ['102', 'Standard Twin', 'standard', 1, 2, 2490],
            ['103', 'Standard Twin', 'standard', 1, 2, 2390],
            ['201', 'Deluxe s balkonem', 'deluxe', 2, 2, 3290],
            ['202', 'Deluxe s výhledem na hory', 'deluxe', 2, 3, 3590],
            ['203', 'Deluxe rodinný', 'deluxe', 2, 4, 3990],
            ['301', 'Junior Suite', 'suite', 3, 2, 4690],
            ['302', 'Suite s vířivkou', 'suite', 3, 2, 5990],
            ['303', 'Rodinné apartmá', 'apartman', 3, 5, 6490],
            ['401', 'Prezidentské apartmá', 'apartman', 4, 4, 9900],
        ];

        $rooms = [];
        foreach ($defs as $i => [$number, $name, $type, $floor, $capacity, $price]) {
            $bg = PlaceholderImage::generate(
                'rooms/room-'.$number.'.jpg',
                'Pokoj '.$number,
                $name,
                1920,
                1080,
                $i,
            );

            $rooms[] = Room::create([
                'number' => $number,
                'name' => $name,
                'description' => 'Komfortní pokoj „'.$name.'“ vybavený smart TV, minibarem, '
                    .'rychlým Wi-Fi a koupelnou s podlahovým vytápěním.',
                'floor' => $floor,
                'capacity' => $capacity,
                'type' => $type,
                'price_per_night' => $price,
                'background_image_path' => $bg,
                'is_active' => true,
            ]);
        }

        return $rooms;
    }

    /** @param array<int, Room> $rooms */
    private function seedTvDevices(array $rooms): void
    {
        $models = ['Samsung HG43 Hotel TV', 'LG 43UR640S', 'Philips 43HFL', 'Samsung HG50'];

        foreach ($rooms as $i => $room) {
            TvDevice::create([
                'room_id' => $room->id,
                'name' => 'TV Pokoj '.$room->number,
                'auth_token' => 'demo-'.Str::lower(Str::random(40)),
                'model' => $models[$i % count($models)],
                'mac_address' => sprintf('AA:BB:CC:%02X:%02X:%02X', $i, ($i * 7) % 256, ($i * 13) % 256),
                'is_online' => $i % 3 !== 0,
                'last_seen_at' => now()->subMinutes($i * 7),
            ]);
        }

        // Jedno nepřiřazené zařízení (na skladě).
        TvDevice::create([
            'room_id' => null,
            'name' => 'TV – sklad / náhrada',
            'auth_token' => 'demo-'.Str::lower(Str::random(40)),
            'model' => 'Samsung HG43 Hotel TV',
            'is_online' => false,
        ]);
    }

    /**
     * @param array<int, Room> $rooms
     * @return array<int, Guest>
     */
    private function seedGuests(array $rooms): array
    {
        $defs = [
            ['David', 'Novák', 'david.novak@example.com', '+420 602 111 222', 0, -1, 3],
            ['Petra', 'Svobodová', 'petra.svobodova@example.com', '+420 603 222 333', 1, 0, 2],
            ['Jan', 'Dvořák', 'jan.dvorak@example.com', '+420 604 333 444', 4, -2, 5],
            ['Eva', 'Černá', 'eva.cerna@example.com', '+420 605 444 555', 6, -1, 4],
            ['Tomáš', 'Procházka', 'tomas.prochazka@example.com', '+420 606 555 666', 7, 0, 1],
            ['Lucie', 'Kučerová', 'lucie.kucerova@example.com', '+420 607 666 777', 9, 2, 3],
            ['Martin', 'Veselý', 'martin.vesely@example.com', '+420 608 777 888', null, 5, 2],
            ['Hana', 'Marková', 'hana.markova@example.com', '+420 609 888 999', null, -10, -7],
        ];

        $guests = [];
        foreach ($defs as $i => [$first, $last, $email, $phone, $roomIdx, $inOffset, $outOffset]) {
            $room = $roomIdx !== null ? $rooms[$roomIdx] : null;

            $guests[] = Guest::create([
                'room_id' => $room?->id,
                'first_name' => $first,
                'last_name' => $last,
                'email' => $email,
                'phone' => $phone,
                'password' => 'password',
                'pin' => str_pad((string) (1000 + $i * 137 % 9000), 4, '0', STR_PAD_LEFT),
                'language' => 'cs',
                'check_in' => now()->addDays($inOffset)->startOfDay(),
                'check_out' => now()->addDays($outOffset)->startOfDay(),
                'is_active' => $outOffset >= 0,
                'notes' => $i === 0 ? 'VIP host – preferuje pokoj v patře se zahradou.' : null,
            ]);
        }

        return $guests;
    }

    /**
     * Kategorie služeb + služby (s náhledem a FHD pozadím).
     *
     * @return array<int, Service>
     */
    private function seedServices(): array
    {
        $catalog = [
            [
                'name' => 'Wellness & Spa',
                'icon' => 'icon-wellness',
                'desc' => 'Vstupte do světa hluboké relaxace. Naše procedury harmonizují tělo i mysl.',
                'services' => [
                    ['Klasická relaxační masáž', 'Uvolnění napětí, zlepšení cirkulace, hluboká relaxace.', 1590, 60],
                    ['Hluboká svalová masáž', 'Intenzivní technika zaměřená na přetížené svalové skupiny.', 1790, 60],
                    ['Aroma masáž', 'Esenciální oleje dle vašeho výběru.', 1990, 75],
                    ['Privátní sauna & vířivka', 'Soukromý wellness pro dvě osoby.', 1200, 90],
                ],
            ],
            [
                'name' => 'Restaurace',
                'icon' => 'icon-restaurant',
                'desc' => 'Gastronomický zážitek z lokálních surovin. Rezervujte si stůl.',
                'services' => [
                    ['Rezervace stolu – à la carte', 'Stůl v hlavní restauraci s výhledem.', 0, 120],
                    ['Degustační menu šéfkuchaře', '5chodové menu s párovanými víny.', 1890, 150],
                    ['Romantická večeře na pokoji', 'Privátní servis přímo na pokoj.', 2490, 120],
                ],
            ],
            [
                'name' => 'Pokojový servis',
                'icon' => 'icon-services',
                'desc' => 'Vše, co potřebujete, přímo na pokoj – 24 hodin denně.',
                'services' => [
                    ['Snídaně na pokoj', 'Kontinentální snídaně doručená v čase dle přání.', 390, 30],
                    ['Noční menu', 'Lehká jídla a nápoje 22:00–6:00.', 0, 45],
                    ['Žehlení a praní', 'Expresní servis do 4 hodin.', 250, 240],
                ],
            ],
            [
                'name' => 'Aktivity & výlety',
                'icon' => 'icon-services',
                'desc' => 'Objevte okolí – sport, příroda i adrenalin.',
                'services' => [
                    ['Zapůjčení e-kol', 'Elektrokola vč. helem a mapy tras.', 690, 480],
                    ['Skipas Svatý Petr', 'Celodenní skipas s dopravou.', 1290, 600],
                    ['Privátní horský průvodce', 'Celodenní výlet s certifikovaným průvodcem.', 3500, 480],
                ],
            ],
            [
                'name' => 'Doprava',
                'icon' => 'icon-services',
                'desc' => 'Pohodlná doprava od dveří ke dveřím.',
                'services' => [
                    ['Letištní transfer (Praha)', 'Privátní transfer z/na letiště Václava Havla.', 3200, 150],
                    ['Odvoz do centra', 'Hotelové vozidlo na zavolání.', 350, 30],
                ],
            ],
            [
                'name' => 'Konference & akce',
                'icon' => 'icon-services',
                'desc' => 'Prostory pro firemní akce, školení i oslavy.',
                'services' => [
                    ['Pronájem konferenčního sálu', 'Sál pro 60 osob vč. techniky.', 8900, 480],
                    ['Coffee break balíček', 'Občerstvení pro účastníky / osoba.', 220, 30],
                ],
            ],
        ];

        $services = [];
        foreach ($catalog as $ci => $cat) {
            $slug = Str::slug($cat['name']);

            $category = ServiceCategory::create([
                'name' => $cat['name'],
                'slug' => $slug,
                'description' => $cat['desc'],
                'icon' => $cat['icon'],
                'thumbnail_path' => PlaceholderImage::generate(
                    'service-categories/'.$slug.'-thumb.jpg', $cat['name'], null, 640, 360, $ci
                ),
                'background_image_path' => PlaceholderImage::generate(
                    'service-categories/'.$slug.'-bg.jpg', $cat['name'], $cat['desc'], 1920, 1080, $ci
                ),
                'sort_order' => $ci,
                'is_active' => true,
            ]);

            foreach ($cat['services'] as $si => [$name, $desc, $price, $duration]) {
                $sSlug = Str::slug($name).'-'.$category->id;
                $services[] = Service::create([
                    'service_category_id' => $category->id,
                    'name' => $name,
                    'slug' => $sSlug,
                    'short_description' => $desc,
                    'description' => $desc.' Rezervaci potvrdíme do 30 minut. '
                        .'V ceně je zahrnut profesionální personál a veškeré vybavení.',
                    'price' => $price,
                    'currency' => 'CZK',
                    'duration_minutes' => $duration,
                    'thumbnail_path' => PlaceholderImage::generate(
                        'services/'.$sSlug.'-thumb.jpg', $name, null, 640, 360, $ci + $si
                    ),
                    'background_image_path' => PlaceholderImage::generate(
                        'services/'.$sSlug.'-bg.jpg', $name, $cat['name'], 1920, 1080, $ci + $si
                    ),
                    'is_bookable' => true,
                    'is_active' => true,
                    'sort_order' => $si,
                ]);
            }
        }

        return $services;
    }

    /**
     * @param array<int, Guest> $guests
     * @param array<int, Service> $services
     */
    private function seedServiceReservations(array $guests, array $services): void
    {
        $statuses = ['pending', 'confirmed', 'completed', 'cancelled', 'confirmed', 'completed'];

        for ($i = 0; $i < 16; $i++) {
            $guest = $guests[$i % count($guests)];
            $service = $services[($i * 3) % count($services)];

            ServiceReservation::create([
                'guest_id' => $guest->id,
                'service_id' => $service->id,
                'reserved_for' => now()->addDays(($i % 7) - 2)->setTime(9 + ($i % 9), ($i % 2) * 30),
                'party_size' => 1 + ($i % 3),
                'status' => $statuses[$i % count($statuses)],
                'price' => $service->price,
                'note' => $i % 4 === 0 ? 'Prosím o tichý kout / klidné prostředí.' : null,
            ]);
        }
    }

    /**
     * Jídelní lístek s cenami.
     *
     * @return array<int, MenuItem>
     */
    private function seedMenu(): array
    {
        $menu = [
            'Snídaně' => [
                ['Kontinentální snídaně', 'Pečivo, máslo, džem, šunka, sýr, káva.', 290, ['lepek', 'mléko'], false],
                ['Míchaná vajíčka se slaninou', 'Tři vejce, domácí slanina, toust.', 220, ['vejce', 'lepek'], false],
                ['Ovesná kaše s ovocem', 'Ovesné vločky, sezónní ovoce, med, ořechy.', 180, ['lepek', 'ořechy'], true],
            ],
            'Předkrmy' => [
                ['Hovězí carpaccio', 'Tence krájené hovězí, parmazán, rukola.', 320, ['mléko'], false],
                ['Kozí sýr s medem', 'Pečený kozí sýr, lesní med, vlašské ořechy.', 280, ['mléko', 'ořechy'], true],
            ],
            'Polévky' => [
                ['Hovězí vývar s nudlemi', 'Domácí vývar, maso, kořenová zelenina.', 120, ['lepek', 'celer'], false],
                ['Dýňový krém', 'Krém z hokkaido s dýňovými semínky.', 140, [], true],
            ],
            'Hlavní jídla' => [
                ['Svíčková na smetaně', 'Hovězí svíčková, knedlík, brusinky.', 380, ['lepek', 'mléko', 'celer'], false],
                ['Pečený pstruh', 'Pstruh na másle, vařené brambory, citron.', 420, ['ryby', 'mléko'], false],
                ['Rizoto s lesními houbami', 'Arborio, lesní houby, parmazán.', 340, ['mléko'], true],
                ['Burger Bohemia', 'Hovězí 200 g, čedar, hranolky, BBQ omáčka.', 360, ['lepek', 'mléko', 'hořčice'], false],
            ],
            'Dezerty' => [
                ['Domácí jablečný štrúdl', 'Teplý štrúdl, vanilková zmrzlina.', 160, ['lepek', 'mléko', 'vejce'], true],
                ['Čokoládový fondant', 'Teplý fondant s tekutým středem.', 190, ['lepek', 'mléko', 'vejce'], true],
            ],
            'Nápoje' => [
                ['Espresso', 'Výběrová káva 100% arabica.', 65, [], true],
                ['Domácí limonáda', 'Máta, citron, zázvor. 0,4 l.', 95, [], true],
                ['Plzeňský ležák 0,5 l', 'Točené pivo.', 75, ['lepek'], true],
                ['Moravské víno 0,15 l', 'Ryzlink rýnský, pozdní sběr.', 110, ['oxid siřičitý'], true],
            ],
        ];

        $items = [];
        $catOrder = 0;
        foreach ($menu as $catName => $rows) {
            $category = MenuCategory::create([
                'name' => $catName,
                'description' => null,
                'sort_order' => $catOrder++,
                'is_active' => true,
            ]);

            foreach ($rows as $si => [$name, $desc, $price, $allergens, $veggie]) {
                $items[] = MenuItem::create([
                    'menu_category_id' => $category->id,
                    'name' => $name,
                    'description' => $desc,
                    'price' => $price,
                    'currency' => 'CZK',
                    'allergens' => $allergens,
                    'is_vegetarian' => $veggie,
                    'is_vegan' => false,
                    'is_gluten_free' => ! in_array('lepek', $allergens, true),
                    'is_available' => true,
                    'image_path' => PlaceholderImage::generate(
                        'menu/'.Str::slug($name).'.jpg', $name, $catName, 640, 480, $catOrder + $si
                    ),
                    'sort_order' => $si,
                ]);
            }
        }

        return $items;
    }

    /**
     * @param array<int, Guest> $guests
     * @param array<int, MenuItem> $menuItems
     * @param array<int, Service> $services
     */
    private function seedOrders(array $guests, array $menuItems, array $services): void
    {
        $statuses = ['new', 'preparing', 'delivered', 'paid', 'delivered', 'cancelled'];

        for ($i = 0; $i < 10; $i++) {
            $guest = $guests[$i % count($guests)];

            $order = Order::create([
                'guest_id' => $guest->id,
                'room_id' => $guest->room_id,
                'status' => $statuses[$i % count($statuses)],
                'currency' => 'CZK',
                'note' => $i % 3 === 0 ? 'Doručit prosím po 18:00.' : null,
                'ordered_at' => now()->subHours($i * 5),
                'total' => 0,
            ]);

            // 1–3 položky z menu.
            $lineCount = 1 + ($i % 3);
            for ($l = 0; $l < $lineCount; $l++) {
                $item = $menuItems[($i * 2 + $l) % count($menuItems)];
                $qty = 1 + (($i + $l) % 2);
                $this->addOrderItem($order, $item, $item->name, (float) $item->price, $qty);
            }

            // Občas placená služba.
            if ($i % 2 === 0) {
                $service = $services[($i * 5) % count($services)];
                if ((float) $service->price > 0) {
                    $this->addOrderItem($order, $service, $service->name, (float) $service->price, 1);
                }
            }

            $order->recalculateTotal();
        }
    }

    private function addOrderItem(Order $order, $orderable, string $name, float $price, int $qty): void
    {
        OrderItem::create([
            'order_id' => $order->id,
            'orderable_type' => $orderable->getMorphClass(),
            'orderable_id' => $orderable->id,
            'name' => $name,
            'unit_price' => $price,
            'quantity' => $qty,
            'line_total' => $price * $qty,
        ]);
    }
}
