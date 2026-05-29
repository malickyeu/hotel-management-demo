<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Concerns\HandlesUploads;
use App\Http\Controllers\Controller;
use App\Models\HotelSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class HotelSettingController extends Controller
{
    use HandlesUploads;

    public function edit(): Response
    {
        $setting = HotelSetting::current();

        return Inertia::render('Admin/Settings/Edit', [
            'setting' => [
                ...$setting->only([
                    'id', 'name', 'tagline', 'description', 'address', 'city', 'postal_code',
                    'country', 'phone', 'email', 'website', 'checkin_time', 'checkout_time',
                    'primary_color', 'wifi_name', 'wifi_password',
                ]),
                'latitude' => $setting->latitude !== null ? (float) $setting->latitude : null,
                'longitude' => $setting->longitude !== null ? (float) $setting->longitude : null,
                'logo_url' => $setting->logo_path ? Storage::url($setting->logo_path) : null,
            ],
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $setting = HotelSetting::current();

        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'tagline' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'address' => ['nullable', 'string', 'max:255'],
            'city' => ['nullable', 'string', 'max:255'],
            'postal_code' => ['nullable', 'string', 'max:16'],
            'country' => ['nullable', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:32'],
            'email' => ['nullable', 'email', 'max:255'],
            'website' => ['nullable', 'string', 'max:255'],
            'checkin_time' => ['nullable', 'string', 'max:8'],
            'checkout_time' => ['nullable', 'string', 'max:8'],
            'primary_color' => ['nullable', 'string', 'max:9'],
            'latitude' => ['nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180'],
            'wifi_name' => ['nullable', 'string', 'max:255'],
            'wifi_password' => ['nullable', 'string', 'max:255'],
            'logo' => ['nullable', 'image', 'max:8192'],
        ]);

        unset($data['logo']);
        $data['logo_path'] = $this->storeUpload($request, 'logo', 'hotel', $setting->logo_path);

        $setting->update($data);

        return back()->with('success', 'Nastavení hotelu bylo uloženo.');
    }
}
