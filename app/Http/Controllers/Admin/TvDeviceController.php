<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Room;
use App\Models\TvDevice;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TvDeviceController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/TvDevices/Index', [
            'devices' => TvDevice::with('room')
                ->orderBy('name')
                ->get()
                ->map(fn (TvDevice $d) => [
                    'id' => $d->id,
                    'name' => $d->name,
                    'auth_token' => $d->auth_token,
                    'model' => $d->model,
                    'mac_address' => $d->mac_address,
                    'is_online' => $d->is_online,
                    'last_seen_at' => $d->last_seen_at?->format('d.m.Y H:i'),
                    'room' => $d->room ? $d->room->number.' – '.$d->room->name : null,
                ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/TvDevices/Form', [
            'rooms' => $this->roomOptions(),
            'suggestedToken' => TvDevice::generateToken(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        TvDevice::create($this->validated($request));

        return redirect()->route('admin.tv-devices.index')->with('success', 'TV zařízení bylo přidáno.');
    }

    public function edit(TvDevice $tvDevice): Response
    {
        return Inertia::render('Admin/TvDevices/Form', [
            'device' => $tvDevice->only([
                'id', 'name', 'auth_token', 'model', 'mac_address', 'is_online', 'room_id',
            ]),
            'rooms' => $this->roomOptions(),
        ]);
    }

    public function update(Request $request, TvDevice $tvDevice): RedirectResponse
    {
        $tvDevice->update($this->validated($request, $tvDevice));

        return redirect()->route('admin.tv-devices.index')->with('success', 'TV zařízení bylo upraveno.');
    }

    public function regenerateToken(TvDevice $tvDevice): RedirectResponse
    {
        $tvDevice->update(['auth_token' => TvDevice::generateToken()]);

        return back()->with('success', 'Autorizační token byl vygenerován znovu.');
    }

    public function destroy(TvDevice $tvDevice): RedirectResponse
    {
        $tvDevice->delete();

        return redirect()->route('admin.tv-devices.index')->with('success', 'TV zařízení bylo smazáno.');
    }

    private function roomOptions(): array
    {
        return Room::orderBy('number')->get(['id', 'number', 'name'])
            ->map(fn (Room $r) => ['value' => $r->id, 'label' => $r->number.' – '.$r->name])
            ->all();
    }

    private function validated(Request $request, ?TvDevice $device = null): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'auth_token' => ['required', 'string', 'max:64', 'unique:tv_devices,auth_token'.($device ? ','.$device->id : '')],
            'model' => ['nullable', 'string', 'max:255'],
            'mac_address' => ['nullable', 'string', 'max:32'],
            'room_id' => ['nullable', 'exists:rooms,id'],
            'is_online' => ['boolean'],
        ]);
    }
}
