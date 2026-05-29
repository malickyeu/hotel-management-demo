<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Guest;
use App\Models\Room;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class GuestController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Guests/Index', [
            'guests' => Guest::with('room')
                ->withCount(['orders', 'reservations'])
                ->orderByDesc('is_active')
                ->orderBy('last_name')
                ->get()
                ->map(fn (Guest $g) => [
                    'id' => $g->id,
                    'full_name' => $g->full_name,
                    'email' => $g->email,
                    'phone' => $g->phone,
                    'room' => $g->room?->number,
                    'check_in' => $g->check_in?->format('d.m.Y'),
                    'check_out' => $g->check_out?->format('d.m.Y'),
                    'is_active' => $g->is_active,
                    'orders_count' => $g->orders_count,
                    'reservations_count' => $g->reservations_count,
                ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Guests/Form', ['rooms' => $this->roomOptions()]);
    }

    public function store(Request $request): RedirectResponse
    {
        Guest::create($this->validated($request));

        return redirect()->route('admin.guests.index')->with('success', 'Host byl vytvořen.');
    }

    public function show(Guest $guest): Response
    {
        $guest->load([
            'room',
            'orders.items',
            'reservations.service',
        ]);

        return Inertia::render('Admin/Guests/Show', [
            'guest' => [
                'id' => $guest->id,
                'full_name' => $guest->full_name,
                'email' => $guest->email,
                'phone' => $guest->phone,
                'pin' => $guest->pin,
                'language' => $guest->language,
                'room' => $guest->room ? $guest->room->number.' – '.$guest->room->name : null,
                'check_in' => $guest->check_in?->format('d.m.Y'),
                'check_out' => $guest->check_out?->format('d.m.Y'),
                'is_active' => $guest->is_active,
                'notes' => $guest->notes,
                'orders' => $guest->orders->map(fn ($o) => [
                    'id' => $o->id,
                    'status' => $o->status,
                    'total' => (float) $o->total,
                    'ordered_at' => $o->ordered_at?->format('d.m.Y H:i'),
                    'items' => $o->items->map(fn ($it) => [
                        'name' => $it->name,
                        'quantity' => $it->quantity,
                        'line_total' => (float) $it->line_total,
                    ]),
                ]),
                'reservations' => $guest->reservations->map(fn ($r) => [
                    'id' => $r->id,
                    'service' => $r->service?->name,
                    'reserved_for' => $r->reserved_for?->format('d.m.Y H:i'),
                    'status' => $r->status,
                    'price' => (float) $r->price,
                ]),
            ],
        ]);
    }

    public function edit(Guest $guest): Response
    {
        return Inertia::render('Admin/Guests/Form', [
            'guest' => [
                ...$guest->only(['id', 'first_name', 'last_name', 'email', 'phone', 'pin', 'language', 'is_active', 'notes', 'room_id']),
                'check_in' => $guest->check_in?->format('Y-m-d'),
                'check_out' => $guest->check_out?->format('Y-m-d'),
            ],
            'rooms' => $this->roomOptions(),
        ]);
    }

    public function update(Request $request, Guest $guest): RedirectResponse
    {
        $guest->update($this->validated($request, $guest));

        return redirect()->route('admin.guests.index')->with('success', 'Host byl upraven.');
    }

    public function destroy(Guest $guest): RedirectResponse
    {
        $guest->delete();

        return redirect()->route('admin.guests.index')->with('success', 'Host byl smazán.');
    }

    private function roomOptions(): array
    {
        return Room::orderBy('number')->get(['id', 'number', 'name'])
            ->map(fn (Room $r) => ['value' => $r->id, 'label' => $r->number.' – '.$r->name])
            ->all();
    }

    private function validated(Request $request, ?Guest $guest = null): array
    {
        $data = $request->validate([
            'first_name' => ['required', 'string', 'max:255'],
            'last_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('guests', 'email')->ignore($guest?->id)],
            'phone' => ['nullable', 'string', 'max:32'],
            'pin' => ['nullable', 'string', 'max:12'],
            'password' => ['nullable', 'string', 'min:4', 'max:255'],
            'language' => ['required', 'string', 'max:5'],
            'room_id' => ['nullable', 'exists:rooms,id'],
            'check_in' => ['nullable', 'date'],
            'check_out' => ['nullable', 'date', 'after_or_equal:check_in'],
            'is_active' => ['boolean'],
            'notes' => ['nullable', 'string'],
        ]);

        // Heslo neměníme, pokud nebylo zadáno.
        if (empty($data['password'])) {
            unset($data['password']);
        }

        return $data;
    }
}
