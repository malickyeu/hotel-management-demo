<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Guest;
use App\Models\Service;
use App\Models\ServiceReservation;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ServiceReservationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/ServiceReservations/Index', [
            'reservations' => ServiceReservation::with(['guest', 'service'])
                ->orderByDesc('reserved_for')
                ->get()
                ->map(fn (ServiceReservation $r) => [
                    'id' => $r->id,
                    'guest' => $r->guest?->full_name,
                    'service' => $r->service?->name,
                    'reserved_for' => $r->reserved_for?->format('d.m.Y H:i'),
                    'party_size' => $r->party_size,
                    'status' => $r->status,
                    'price' => (float) $r->price,
                ]),
            'statuses' => ServiceReservation::STATUSES,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/ServiceReservations/Form', [
            'guests' => $this->guestOptions(),
            'services' => $this->serviceOptions(),
            'statuses' => ServiceReservation::STATUSES,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['price'] ??= Service::find($data['service_id'])?->price ?? 0;

        ServiceReservation::create($data);

        return redirect()->route('admin.service-reservations.index')->with('success', 'Rezervace byla vytvořena.');
    }

    public function edit(ServiceReservation $serviceReservation): Response
    {
        return Inertia::render('Admin/ServiceReservations/Form', [
            'reservation' => [
                ...$serviceReservation->only(['id', 'guest_id', 'service_id', 'party_size', 'status', 'note']),
                'reserved_for' => $serviceReservation->reserved_for?->format('Y-m-d\TH:i'),
                'price' => (float) $serviceReservation->price,
            ],
            'guests' => $this->guestOptions(),
            'services' => $this->serviceOptions(),
            'statuses' => ServiceReservation::STATUSES,
        ]);
    }

    public function update(Request $request, ServiceReservation $serviceReservation): RedirectResponse
    {
        $serviceReservation->update($this->validated($request));

        return redirect()->route('admin.service-reservations.index')->with('success', 'Rezervace byla upravena.');
    }

    public function destroy(ServiceReservation $serviceReservation): RedirectResponse
    {
        $serviceReservation->delete();

        return redirect()->route('admin.service-reservations.index')->with('success', 'Rezervace byla smazána.');
    }

    private function guestOptions(): array
    {
        return Guest::orderBy('last_name')->get()
            ->map(fn (Guest $g) => ['value' => $g->id, 'label' => $g->full_name])
            ->all();
    }

    private function serviceOptions(): array
    {
        return Service::orderBy('name')->get(['id', 'name', 'price'])
            ->map(fn (Service $s) => ['value' => $s->id, 'label' => $s->name, 'price' => (float) $s->price])
            ->all();
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'guest_id' => ['required', 'exists:guests,id'],
            'service_id' => ['required', 'exists:services,id'],
            'reserved_for' => ['required', 'date'],
            'party_size' => ['required', 'integer', 'min:1', 'max:50'],
            'status' => ['required', 'in:'.implode(',', ServiceReservation::STATUSES)],
            'price' => ['nullable', 'numeric', 'min:0'],
            'note' => ['nullable', 'string'],
        ]);
    }
}
