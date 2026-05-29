<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Concerns\HandlesUploads;
use App\Http\Controllers\Controller;
use App\Models\Room;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class RoomController extends Controller
{
    use HandlesUploads;

    public const TYPES = ['standard', 'deluxe', 'suite', 'apartman'];

    public function index(): Response
    {
        return Inertia::render('Admin/Rooms/Index', [
            'rooms' => Room::withCount(['tvDevices', 'guests'])
                ->orderBy('number')
                ->get()
                ->map(fn (Room $r) => [
                    'id' => $r->id,
                    'number' => $r->number,
                    'name' => $r->name,
                    'type' => $r->type,
                    'floor' => $r->floor,
                    'capacity' => $r->capacity,
                    'price_per_night' => (float) $r->price_per_night,
                    'is_active' => $r->is_active,
                    'tv_devices_count' => $r->tv_devices_count,
                    'guests_count' => $r->guests_count,
                    'background_url' => $r->background_image_path ? Storage::url($r->background_image_path) : null,
                ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Rooms/Form', ['types' => self::TYPES]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['background_image_path'] = $this->storeUpload($request, 'background_image', 'rooms');

        Room::create($data);

        return redirect()->route('admin.rooms.index')->with('success', 'Pokoj byl vytvořen.');
    }

    public function edit(Room $room): Response
    {
        return Inertia::render('Admin/Rooms/Form', [
            'room' => [
                ...$room->only(['id', 'number', 'name', 'description', 'floor', 'capacity', 'type', 'is_active']),
                'price_per_night' => (float) $room->price_per_night,
                'background_url' => $room->background_image_path ? Storage::url($room->background_image_path) : null,
            ],
            'types' => self::TYPES,
        ]);
    }

    public function update(Request $request, Room $room): RedirectResponse
    {
        $data = $this->validated($request, $room);
        $data['background_image_path'] = $this->storeUpload($request, 'background_image', 'rooms', $room->background_image_path);

        $room->update($data);

        return redirect()->route('admin.rooms.index')->with('success', 'Pokoj byl upraven.');
    }

    public function destroy(Room $room): RedirectResponse
    {
        if ($room->background_image_path) {
            Storage::disk('public')->delete($room->background_image_path);
        }
        $room->delete();

        return redirect()->route('admin.rooms.index')->with('success', 'Pokoj byl smazán.');
    }

    private function validated(Request $request, ?Room $room = null): array
    {
        $data = $request->validate([
            'number' => ['required', 'string', 'max:20', 'unique:rooms,number'.($room ? ','.$room->id : '')],
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'floor' => ['required', 'integer', 'min:0', 'max:200'],
            'capacity' => ['required', 'integer', 'min:1', 'max:20'],
            'type' => ['required', 'in:'.implode(',', self::TYPES)],
            'price_per_night' => ['required', 'numeric', 'min:0'],
            'is_active' => ['boolean'],
            'background_image' => ['nullable', 'image', 'max:8192'],
        ]);

        unset($data['background_image']); // samotný soubor řešíme zvlášť přes storeUpload()

        return $data;
    }
}
