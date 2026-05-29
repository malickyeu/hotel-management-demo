<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Guest;
use App\Models\MenuItem;
use App\Models\Order;
use App\Models\Room;
use App\Models\Service;
use App\Models\ServiceReservation;
use App\Models\TvDevice;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'rooms' => Room::count(),
                'guests' => Guest::where('is_active', true)->count(),
                'tvOnline' => TvDevice::where('is_online', true)->count(),
                'tvTotal' => TvDevice::count(),
                'services' => Service::count(),
                'menuItems' => MenuItem::count(),
                'reservationsPending' => ServiceReservation::where('status', 'pending')->count(),
                'ordersOpen' => Order::whereNotIn('status', ['paid', 'cancelled'])->count(),
                'revenue' => (float) Order::where('status', 'paid')->sum('total'),
            ],
            'upcomingReservations' => ServiceReservation::with(['guest', 'service'])
                ->where('reserved_for', '>=', now()->startOfDay())
                ->orderBy('reserved_for')
                ->limit(8)
                ->get()
                ->map(fn (ServiceReservation $r) => [
                    'id' => $r->id,
                    'guest' => $r->guest?->full_name,
                    'service' => $r->service?->name,
                    'reserved_for' => $r->reserved_for?->format('d.m.Y H:i'),
                    'status' => $r->status,
                ]),
            'recentOrders' => Order::with('guest')
                ->latest('ordered_at')
                ->limit(8)
                ->get()
                ->map(fn (Order $o) => [
                    'id' => $o->id,
                    'guest' => $o->guest?->full_name,
                    'status' => $o->status,
                    'total' => (float) $o->total,
                    'ordered_at' => $o->ordered_at?->format('d.m.Y H:i'),
                ]),
        ]);
    }
}
